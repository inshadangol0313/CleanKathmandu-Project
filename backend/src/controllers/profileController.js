import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";
import { parseWard, validateProfileUpdate } from "../utils/validator.js";
import { setAvatar, updateProfileById } from "../models/userModel.js";

export async function updateProfile(req, res) {
  const error = validateProfileUpdate(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const updated = await updateProfileById(req.user.id, {
    name: req.body.name.trim(),
    phone: req.body.phone.trim(),
    ward: parseWard(req.body.ward),
    alertMinutes: Number(req.body.alertMinutes),
    language: req.body.language,
  });

  res.json({ message: "Profile updated", user: updated });
}

export async function updateAvatar(req, res) {
  if (!req.file) {
    throw new AppError("Please select an image file", 400);
  }

  const newPath = `avatars/${req.file.filename}`;
  const oldPath = req.user.avatar_path;

  try {
    const user = await setAvatar(req.user.id, newPath);
    if (oldPath && oldPath !== newPath) {
      await removeUpload(oldPath);
    }
    res.json({ message: "Profile picture updated", user });
  } catch (err) {
    await removeUpload(newPath);
    throw err;
  }
}

export async function deleteAvatar(req, res) {
  if (req.user.role === "resident") {
    throw new AppError(
      "Profile picture is mandatory for residents. Upload a new photo to replace it.",
      400,
    );
  }

  const oldPath = req.user.avatar_path;
  const user = await setAvatar(req.user.id, null);
  if (oldPath) {
    await removeUpload(oldPath);
  }
  res.json({ message: "Profile picture removed", user });
}
