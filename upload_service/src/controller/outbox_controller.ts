import type { Request, Response } from "express";
import type { IOutboxService } from "../services/outbox_service.js";

export interface IOutboxController {
    store_outbox(req: Request, res: Response): Promise<void>;
}

export class OutboxController implements IOutboxController {
    constructor(private outboxService: IOutboxService) {}

    store_outbox = async (req: Request, res: Response): Promise<void> => {
        try {
            const outbox = await this.outboxService.storeOutbox(req.body ?? {});
            res.status(201).json({ success: true, data: outbox });
        } catch (error: any) {
            res.status(400).json({ success: false, message: error.message });
        }
    };
}
