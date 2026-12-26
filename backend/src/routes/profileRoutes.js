import { Router } from "express";
import {
  deleteAvatar,
  updateAvatar,
  updateProfile,
} from "../controllers/profileController.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.put("/", updateProfile);
router.put("/avatar", uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", deleteAvatar);

export default router;
