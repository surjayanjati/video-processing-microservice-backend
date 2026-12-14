import Express from "express";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import videoRouter from "./src/routes/video_routes.js";
import outboxRouter from "./src/routes/outbox_routes.js";
import { swaggerSpec } from "./src/config/swagger_config.js";

dotenv.config();

const PORT = process.env.PORT || 3000;
const app = Express();
app.use(Express.json());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/v1/video", videoRouter);
app.use("/api/v1/outbox", outboxRouter);

export { app };

async function startServer(
    onStartup?: () => Promise<void>,
    onShutdown?: () => Promise<void>,
) {
    try {
        if (onStartup) {
            await onStartup();
        }

        const server = app.listen(PORT, () => {
            console.log(`Server is starting on port no ${PORT}`);
            console.log(`Swagger Docs available at http://127.0.0.1:${PORT}/docs`);
        });

        const shutdown = (signal: string) => {
            console.log(`\n${signal} received. Closing server...`);
            server.close(async () => {
                try {
                    if (onShutdown) {
                        await onShutdown();
                    }
                } finally {
                    process.exit(0);
                }
            });
        };

        process.on("SIGINT", () => shutdown("SIGINT"));
        process.on("SIGTERM", () => shutdown("SIGTERM"));
    } catch (error) {
        console.error("Startup failed:", error);
        process.exit(1);
    }
}

export default startServer;
