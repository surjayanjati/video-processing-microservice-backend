export interface IVideoUtils {
    logVideoUpload(payload: Record<string, unknown>): void;
}

export class VideoUtils implements IVideoUtils {
    logVideoUpload(payload: Record<string, unknown>): void {
        console.log("VideoUtils -> video-upload payload:", payload);
    }
}
