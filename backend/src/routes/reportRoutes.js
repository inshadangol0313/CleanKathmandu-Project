import { Router } from "express";
import {
  getReports,
  getReportStats,
  getReportById,
  createReport,
  updateReport,
  updateReportStatus,
  deleteReport,
} from "../controllers/reportController.js";
import { authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/stats", authorize("admin"), getReportStats);
router.get("/", getReports);
router.get("/:id", getReportById);
router.post("/", createReport);
router.put("/:id", updateReport);
router.patch("/:id/status", authorize("admin"), updateReportStatus);
router.delete("/:id", deleteReport);

export default router;
