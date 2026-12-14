import { Router } from "express";
import { video_controller } from "../registry/video_registry.js";

const videoRouter = Router();

videoRouter.post("/video-upload", video_controller.video_upload);

export default videoRouter;
