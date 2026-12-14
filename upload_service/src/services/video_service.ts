import type { IVideoUtils } from "../utils/video_utils.js";

export interface IVideoService {
    uploadVideo(payload: Record<string, unknown>): Promise<{ message: string }>;
}

export class VideoService implements IVideoService {
    constructor(private videoUtils: IVideoUtils) { }

    async uploadVideo(payload: Record<string, unknown>): Promise<{ message: string }> {
        this.videoUtils.logVideoUpload(payload);
        console.log("VideoService -> uploadVideo processed");
        return { message: "Video upload logged successfully" };
    };



}
