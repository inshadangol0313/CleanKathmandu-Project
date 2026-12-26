import { Router } from "express";
import {
  createUserByAdmin,
  deleteUser,
  getUsers,
  updateUser,
  updateUserRole,
} from "../controllers/userController.js";
import { authorize } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.use(authorize("admin"));
router.get("/", getUsers);
router.post("/", uploadAvatar, checkFileSignature, createUserByAdmin);
router.put("/:id", uploadAvatar, checkFileSignature, updateUser);
router.patch("/:id/role", updateUserRole);
router.delete("/:id", deleteUser);

export default router;
