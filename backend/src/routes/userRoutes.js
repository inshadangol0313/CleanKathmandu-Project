import { Router } from "express";
import {
  createUserByAdmin,
  deleteUser,
  getUsers,
  updateUser,
  updateUserRole,
} from "../controllers/userController.js";
import { authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.use(authorize("admin"));
router.get("/", getUsers);
router.post("/", createUserByAdmin);
router.put("/:id", updateUser);
router.patch("/:id/role", updateUserRole);
router.delete("/:id", deleteUser);

export default router;
