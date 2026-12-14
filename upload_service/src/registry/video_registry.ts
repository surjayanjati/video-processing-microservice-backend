import { VideoController } from "../controller/video_controller.js";
import { VideoService } from "../services/video_service.js";
import { VideoUtils } from "../utils/video_utils.js";

const video_utils = new VideoUtils();
const video_service = new VideoService(video_utils);
const video_controller = new VideoController(video_service);

export { video_utils, video_service, video_controller };
