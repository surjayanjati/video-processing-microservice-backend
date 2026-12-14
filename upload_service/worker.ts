import dotenv from "dotenv";
import { OutboxStatus } from "./src/models/outbox_model.js";
import { mongodb_config, queue_service } from "./src/registry/common_registry.js";
import { outbox_service } from "./src/registry/outbox_registry.js";

dotenv.config();

let isRunning = true;

async function handleQueueMessage(body: string): Promise<void> {
    const payload = JSON.parse(body);
    const { outboxId } = payload;

    if (!outboxId) {
        console.warn("Skipping message without outboxId:", payload);
        return;
    }

    const outbox = await outbox_service.getOutboxById(outboxId);
    if (!outbox || outbox.status === OutboxStatus.COMPLETED) {
        console.log(`Skipping outbox ${outboxId}: already completed or not found.`);
        return;
    }

    console.log("Processing queue message:", payload);
    // Add video processing logic here

    await outbox_service.updateStatus(outboxId, OutboxStatus.COMPLETED);
    console.log(`Outbox ${outboxId} marked as COMPLETED.`);
}

async function listenToQueue() {
    while (isRunning) {
        try {
            await queue_service.receiveAndProcess(handleQueueMessage);
        } catch (error: any) {
            console.error("SQS worker error:", error.message);
            await new Promise((r) => setTimeout(r, 3000));
        }
    }
}

const shutdown = (signal: string) => {
    console.log(`\n${signal} received. Stopping worker after current job...`);
    isRunning = false;
};

async function startWorker() {
    try {
        await mongodb_config.init();
        console.log("Worker has started. Listening to SQS...");
        process.on("SIGINT", () => shutdown("SIGINT"));
        process.on("SIGTERM", () => shutdown("SIGTERM"));
        await listenToQueue();
    } catch (error: any) {
        console.error(`Worker startup error: ${error.message}`);
    } finally {
        await mongodb_config.close();
        console.log("Worker has stopped completely.");
        process.exit(0);
    }
}

startWorker();
