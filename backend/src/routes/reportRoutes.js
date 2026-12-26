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
import { uploadReportPhoto } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.get("/stats", authorize("admin"), getReportStats);
router.get("/", getReports);
router.get("/:id", getReportById);
router.post("/", uploadReportPhoto, checkFileSignature, createReport);
router.put("/:id", uploadReportPhoto, checkFileSignature, updateReport);
router.patch("/:id/status", authorize("admin"), updateReportStatus);
router.delete("/:id", deleteReport);

export default router;
