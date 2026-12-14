const PORT = process.env.PORT || 8500;

export const swaggerSpec = {
    openapi: "3.0.0",
    info: {
        title: "Video Upload Service API",
        version: "1.0.0",
        description: "API documentation for the video-player upload_service",
    },
    servers: [
        {
            url: `http://127.0.0.1:${PORT}`,
            description: "Local server",
        },
    ],
    tags: [
        { name: "Video", description: "Video upload endpoints" },
        { name: "Outbox", description: "Outbox endpoints" },
    ],
    paths: {
        "/api/v1/video/video-upload": {
            post: {
                tags: ["Video"],
                summary: "Upload video metadata / log upload",
                requestBody: {
                    required: false,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    title: { type: "string", example: "Sample Video" },
                                    fileName: { type: "string", example: "demo.mp4" },
                                },
                            },
                        },
                    },
                },
                responses: {
                    200: { description: "Video upload logged successfully" },
                    500: { description: "Server error" },
                },
            },
        },
        "/api/v1/outbox/store": {
            post: {
                tags: ["Outbox"],
                summary: "Store a new outbox entry",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                required: ["urlPath", "thumbnailPath", "uploadedBy"],
                                properties: {
                                    urlPath: { type: "string", example: "raw_uploads/test.mp4" },
                                    thumbnailPath: { type: "string", example: "raw_uploads/test_thumbnail.png" },
                                    uploadedBy: { type: "string", example: "user_1" },
                                    status: {
                                        type: "string",
                                        enum: ["PENDING", "PROCESSING", "COMPLETED", "FAILED"],
                                        default: "PENDING",
                                    },
                                },
                            },
                        },
                    },
                },
                responses: {
                    201: { description: "Outbox entry created successfully" },
                    400: { description: "Validation or storage error" },
                },
            },
        },
    },
};
