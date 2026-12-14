import type { Request, Response } from "express";
import type { IVideoService } from "../services/video_service.js";

export interface IVideoController {
    video_upload(req: Request, res: Response): Promise<void>;
}

export class VideoController implements IVideoController {
    constructor(private videoService: IVideoService) {}

    video_upload = async (req: Request, res: Response): Promise<void> => {
        try {
            console.log("VideoController -> video_upload called", req.body);
            const result = await this.videoService.uploadVideo(req.body ?? {});
            res.status(200).json({ success: true, ...result });
        } catch (error: any) {
            res.status(500).json({ success: false, message: error.message });
        }
    };
}
