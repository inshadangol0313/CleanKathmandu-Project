import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import multer from "multer";
import { UPLOAD_ROOT } from "../config/paths.js";
import { AppError } from "../utils/AppError.js";

const IMAGE_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const PDF_TYPES = {
  "application/pdf": ".pdf",
};

function createUploader({ folder, types, maxSize, field }) {
  const destinationDir = path.join(UPLOAD_ROOT, folder);
  fs.mkdirSync(destinationDir, { recursive: true });

  const storage = multer.diskStorage({
    destination(req, file, cb) {
      fs.mkdirSync(destinationDir, { recursive: true });
      cb(null, destinationDir);
    },
    filename(req, file, cb) {
      const ext = types[file.mimetype] || path.extname(file.originalname).toLowerCase();
      cb(null, `${crypto.randomUUID()}${ext}`);
    },
  });

  const fileFilter = (req, file, cb) => {
    if (!types[file.mimetype]) {
      const allowed = Object.values(types).join(", ");
      return cb(new AppError(`Unsupported file type. Allowed: ${allowed}`, 400));
    }
    cb(null, true);
  };

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: maxSize },
  }).single(field);
}

export const uploadAvatar = createUploader({
  folder: "avatars",
  types: IMAGE_TYPES,
  maxSize: 2 * 1024 * 1024,
  field: "avatar",
});

export const uploadReportPhoto = createUploader({
  folder: "reports",
  types: IMAGE_TYPES,
  maxSize: 5 * 1024 * 1024,
  field: "photo",
});

export const uploadPdf = createUploader({
  folder: "documents",
  types: PDF_TYPES,
  maxSize: 5 * 1024 * 1024,
  field: "file",
});
