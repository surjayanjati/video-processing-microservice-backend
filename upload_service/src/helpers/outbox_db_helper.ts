import { OutboxModel, OutboxStatus, type IOutbox } from "../models/outbox_model.js";
import type { OutboxPayload } from "../utils/outbox_utils.js";

export interface IOutboxDbHelper {
    createOutbox(data: OutboxPayload): Promise<IOutbox>;
    getPendingOutbox(limit?: number): Promise<IOutbox[]>;
    getOutboxById(id: string): Promise<IOutbox | null>;
    updateStatus(id: string, status: OutboxStatus): Promise<void>;
}

export class OutboxDbHelper implements IOutboxDbHelper {
    async createOutbox(data: OutboxPayload): Promise<IOutbox> {
        const outbox = await OutboxModel.create(data);
        return outbox;
    }

    async getPendingOutbox(limit: number = 50): Promise<IOutbox[]> {
        return await OutboxModel.find({ status: OutboxStatus.PENDING })
            .sort({ createdAt: 1 })
            .limit(limit);
    }

    async getOutboxById(id: string): Promise<IOutbox | null> {
        return await OutboxModel.findById(id);
    }

    async updateStatus(id: string, status: OutboxStatus): Promise<void> {
        await OutboxModel.findByIdAndUpdate(id, { status });
    }
}
