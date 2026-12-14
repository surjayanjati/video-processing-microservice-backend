import mongoose, { Document, Schema } from "mongoose";

export enum OutboxStatus {
    PENDING = "PENDING",
    PROCESSING = "PROCESSING",
    COMPLETED = "COMPLETED",
    FAILED = "FAILED",
}

export interface IOutbox extends Document {
    urlPath: string;
    thumbnailPath: string;
    uploadedBy: string;
    status: OutboxStatus;
    createdAt: Date;
    updatedAt: Date;
}

const outboxSchema = new Schema<IOutbox>(
    {
        urlPath: {
            type: String,
            required: true,
            trim: true,
        },
        thumbnailPath: {
            type: String,
            required: true,
            trim: true,
        },
        uploadedBy: {
            type: String,
            required: true,
            trim: true,
        },
        status: {
            type: String,
            enum: Object.values(OutboxStatus),
            default: OutboxStatus.PENDING,
            required: true,
        },
    },
    { timestamps: true },
);

export const OutboxModel = mongoose.model<IOutbox>("outbox", outboxSchema);
