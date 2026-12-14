import { OutboxStatus } from "../models/outbox_model.js";

export interface OutboxPayload {
    urlPath: string;
    thumbnailPath: string;
    uploadedBy: string;
    status?: OutboxStatus;
}

export interface IOutboxUtils {
    validateOutboxBody(body: any): OutboxPayload;
}

export class OutboxUtils implements IOutboxUtils {
    validateOutboxBody(body: any): OutboxPayload {
        if (!body || typeof body !== "object") {
            throw new Error("Request body must be a JSON object");
        }

        const { urlPath, thumbnailPath, uploadedBy, status } = body;

        if (!urlPath || typeof urlPath !== "string" || !urlPath.trim()) {
            throw new Error("urlPath is required and must be a non-empty string");
        }

        if (!thumbnailPath || typeof thumbnailPath !== "string" || !thumbnailPath.trim()) {
            throw new Error("thumbnailPath is required and must be a non-empty string");
        }

        if (!uploadedBy || typeof uploadedBy !== "string" || !uploadedBy.trim()) {
            throw new Error("uploadedBy is required and must be a non-empty string");
        }

        if (status !== undefined && !Object.values(OutboxStatus).includes(status)) {
            throw new Error(
                `Invalid status. Allowed values: ${Object.values(OutboxStatus).join(", ")}`,
            );
        }

        return {
            urlPath: urlPath.trim(),
            thumbnailPath: thumbnailPath.trim(),
            uploadedBy: uploadedBy.trim(),
            status: status ?? OutboxStatus.PENDING,
        };
    }
}
