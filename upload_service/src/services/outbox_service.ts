import type { IOutboxDbHelper } from "../helpers/outbox_db_helper.js";
import { OutboxStatus, type IOutbox } from "../models/outbox_model.js";
import type { IOutboxUtils } from "../utils/outbox_utils.js";

export interface IOutboxService {
    storeOutbox(body: any): Promise<IOutbox>;
    getPendingOutbox(limit?: number): Promise<IOutbox[]>;
    getOutboxById(id: string): Promise<IOutbox | null>;
    updateStatus(id: string, status: OutboxStatus): Promise<void>;
}

export class OutboxService implements IOutboxService {
    constructor(
        private outboxUtils: IOutboxUtils,
        private outboxDbHelper: IOutboxDbHelper,
    ) {}

    async storeOutbox(body: any): Promise<IOutbox> {
        const validatedData = this.outboxUtils.validateOutboxBody(body);
        return await this.outboxDbHelper.createOutbox(validatedData);
    }

    async getPendingOutbox(limit: number = 50): Promise<IOutbox[]> {
        return await this.outboxDbHelper.getPendingOutbox(limit);
    }

    async getOutboxById(id: string): Promise<IOutbox | null> {
        return await this.outboxDbHelper.getOutboxById(id);
    }

    async updateStatus(id: string, status: OutboxStatus): Promise<void> {
        await this.outboxDbHelper.updateStatus(id, status);
    }
}
