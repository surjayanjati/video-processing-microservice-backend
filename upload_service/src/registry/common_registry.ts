import { MongodbConfig } from "../config/mongo_config.js";
import { QueueService } from "../services/queue_service.js";

const mongodb_config = new MongodbConfig();
const queue_service = new QueueService();

export { mongodb_config, queue_service };
