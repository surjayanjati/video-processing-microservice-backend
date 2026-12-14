import startServer, { app } from "./server.js";
import { mongodb_config } from "./src/registry/common_registry.js";

async function onStartup() {
    console.log("Before starting: initializing upload_service...");
    await mongodb_config.init();
    void app;
}

async function onShutdown() {
    console.log("After server done: closing upload_service...");
    await mongodb_config.close();
}

startServer(onStartup, onShutdown);
