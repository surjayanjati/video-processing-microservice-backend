import dotenv from "dotenv";
import { OutboxStatus } from "./src/models/outbox_model.js";
import { mongodb_config, queue_service } from "./src/registry/common_registry.js";
import { outbox_service } from "./src/registry/outbox_registry.js";

dotenv.config();

const POLL_INTERVAL_MS = 10_000;
const BATCH_LIMIT = 50;

let isRunning = true;

async function processPendingOutbox(): Promise<void> {
    const pendingItems = await outbox_service.getPendingOutbox(BATCH_LIMIT);
    if (!pendingItems.length) {
        return;
    }

    console.log(`Found ${pendingItems.length} pending outbox item(s). Pushing to SQS...`);

    for (const item of pendingItems) {
        await queue_service.sendMessage({
            outboxId: String(item._id),
            urlPath: item.urlPath,
            thumbnailPath: item.thumbnailPath,
            uploadedBy: item.uploadedBy,
        });
        await outbox_service.updateStatus(String(item._id), OutboxStatus.PROCESSING);
    }
}

async function pollOutbox(): Promise<void> {
    while (isRunning) {
        try {
            await processPendingOutbox();
        } catch (error: any) {
            console.error("Outbox worker error:", error.message);
        }
        if (isRunning) {
            await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
        }
    }
}

const shutdown = (signal: string) => {
    console.log(`\n${signal} received. Stopping outbox worker...`);
    isRunning = false;
};

async function startOutboxWorker(): Promise<void> {
    try {
        await mongodb_config.init();
        console.log("Outbox worker started. Checking DB every 10 seconds...");
        process.on("SIGINT", () => shutdown("SIGINT"));
        process.on("SIGTERM", () => shutdown("SIGTERM"));
        await pollOutbox();
    } catch (error: any) {
        console.error(`Outbox worker startup error: ${error.message}`);
    } finally {
        await mongodb_config.close();
        console.log("Outbox worker stopped completely.");
        process.exit(0);
    }
}

startOutboxWorker();
