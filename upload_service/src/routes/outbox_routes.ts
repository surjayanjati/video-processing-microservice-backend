import { Router } from "express";
import { outbox_controller } from "../registry/outbox_registry.js";

const outboxRouter = Router();

/**
 * @swagger
 * /api/v1/outbox/store:
 *   post:
 *     summary: Store a new outbox entry
 *     tags: [Outbox]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - urlPath
 *               - thumbnailPath
 *               - uploadedBy
 *             properties:
 *               urlPath:
 *                 type: string
 *                 example: "videos/12345.mp4"
 *               thumbnailPath:
 *                 type: string
 *                 example: "thumbnails/12345.jpg"
 *               uploadedBy:
 *                 type: string
 *                 example: "user_1"
 *               status:
 *                 type: string
 *                 enum: [PENDING, PROCESSING, COMPLETED, FAILED]
 *                 default: PENDING
 *     responses:
 *       201:
 *         description: Outbox entry created successfully
 *       400:
 *         description: Validation or storage error
 */
outboxRouter.post("/store", outbox_controller.store_outbox);

export default outboxRouter;
