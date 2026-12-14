import { OutboxController } from "../controller/outbox_controller.js";
import { OutboxDbHelper } from "../helpers/outbox_db_helper.js";
import { OutboxService } from "../services/outbox_service.js";
import { OutboxUtils } from "../utils/outbox_utils.js";

const outbox_utils = new OutboxUtils();
const outbox_db_helper = new OutboxDbHelper();
const outbox_service = new OutboxService(outbox_utils, outbox_db_helper);
const outbox_controller = new OutboxController(outbox_service);

export { outbox_utils, outbox_db_helper, outbox_service, outbox_controller };
