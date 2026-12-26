import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";
import {
  parseWard,
  validateAdminCreateUser,
  validateAdminUpdateUser,
} from "../utils/validator.js";
import {
  createUser,
  deleteUserById,
  findAllUsers,
  findByEmail,
  findById,
  updateRole,
  updateUserById,
} from "../models/userModel.js";

const VALID_ROLES = ["resident", "admin"];

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid user id", 400);
  }
  return id;
}

export async function getUsers(req, res) {
  const { search, role } = req.query;
  const users = await findAllUsers({ search, role });
  res.json(users);
}

export async function createUserByAdmin(req, res) {
  const avatarPath = req.file ? `avatars/${req.file.filename}` : null;

  try {
    const error = validateAdminCreateUser(req.body);
    if (error) {
      throw new AppError(error, 400);
    }

    if (req.body.role === "resident" && !avatarPath) {
      throw new AppError("Profile picture is mandatory for residents", 400);
    }

    const email = req.body.email.trim().toLowerCase();
    const existing = await findByEmail(email);
    if (existing) {
      throw new AppError("Email already registered", 409);
    }

    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const created = await createUser({
      name: req.body.name.trim(),
      email,
      phone: req.body.phone.trim(),
      ward: parseWard(req.body.ward),
      role: req.body.role,
      passwordHash,
      avatarPath,
    });

    res.status(201).json(created);
  } catch (err) {
    if (avatarPath) {
      await removeUpload(avatarPath);
    }
    throw err;
  }
}

export async function updateUser(req, res) {
  const avatarPath = req.file ? `avatars/${req.file.filename}` : null;

  try {
    const id = parseId(req.params.id);
    const error = validateAdminUpdateUser(req.body);
    if (error) {
      throw new AppError(error, 400);
    }

    const target = await findById(id);
    if (!target) {
      throw new AppError("User not found", 404);
    }

    if (id === req.user.id && req.body.role !== "admin") {
      throw new AppError("You cannot demote your own admin account", 400);
    }

    if (req.body.role === "resident" && !target.avatar_path && !avatarPath) {
      throw new AppError(
        "Residents must have a profile picture before switching to resident role",
        400,
      );
    }

    const email = req.body.email.trim().toLowerCase();
    const existingEmail = await findByEmail(email);
    if (existingEmail && existingEmail.id !== id) {
      throw new AppError("Another account already uses this email", 409);
    }

    const updated = await updateUserById(id, {
      name: req.body.name.trim(),
      email,
      phone: req.body.phone.trim(),
      ward: parseWard(req.body.ward),
      role: req.body.role,
      avatarPath,
    });

    if (avatarPath && target.avatar_path && target.avatar_path !== avatarPath) {
      await removeUpload(target.avatar_path);
    }

    res.json(updated);
  } catch (err) {
    if (avatarPath) {
      await removeUpload(avatarPath);
    }
    throw err;
  }
}

export async function updateUserRole(req, res) {
  const id = parseId(req.params.id);

  const { role } = req.body ?? {};
  if (!VALID_ROLES.includes(role)) {
    throw new AppError("Role must be resident or admin", 400);
  }

  if (id === req.user.id && role !== "admin") {
    throw new AppError("You cannot demote your own admin account", 400);
  }

  const target = await findById(id);
  if (!target) {
    throw new AppError("User not found", 404);
  }

  const updated = await updateRole(id, role);
  res.json(updated);
}

export async function deleteUser(req, res) {
  const id = parseId(req.params.id);

  if (id === req.user.id) {
    throw new AppError("You cannot delete your own admin account", 400);
  }

  const deleted = await deleteUserById(id);
  if (!deleted) {
    throw new AppError("User not found", 404);
  }

  if (deleted.avatar_path) {
    await removeUpload(deleted.avatar_path);
  }

  res.json({ message: "User deleted", user: deleted });
}
