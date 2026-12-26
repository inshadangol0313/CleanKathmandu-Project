import { Router } from "express";
import {
  createSchedule,
  deleteGuideline,
  deleteSchedule,
  downloadGuideline,
  getSchedule,
  listSchedules,
  listSubscribers,
  subscribeSchedule,
  unsubscribeSchedule,
  updateSchedule,
  uploadGuideline,
} from "../controllers/scheduleController.js";
import {
  authorize,
  optionalProtect,
  protect,
} from "../middleware/authMiddleware.js";
import { uploadPdf } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.get("/", optionalProtect, listSchedules);
router.get("/:id", optionalProtect, getSchedule);

router.post("/", protect, authorize("admin"), createSchedule);
router.put("/:id", protect, authorize("admin"), updateSchedule);
router.delete("/:id", protect, authorize("admin"), deleteSchedule);

router.put(
  "/:id/guideline",
  protect,
  authorize("admin"),
  uploadPdf,
  checkFileSignature,
  uploadGuideline,
);
router.delete(
  "/:id/guideline",
  protect,
  authorize("admin"),
  deleteGuideline,
);
router.get("/:id/guideline", protect, downloadGuideline);

router.post(
  "/:id/subscribe",
  protect,
  authorize("resident"),
  subscribeSchedule,
);
router.delete(
  "/:id/subscribe",
  protect,
  authorize("resident"),
  unsubscribeSchedule,
);
router.get("/:id/subscribers", protect, authorize("admin"), listSubscribers);

export default router;
