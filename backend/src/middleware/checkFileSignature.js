import fs from "node:fs/promises";
import path from "node:path";
import { AppError } from "../utils/AppError.js";

function matchesMagicBytes(buf, ext) {
  if (ext === ".jpg") {
    return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (ext === ".png") {
    return (
      buf.length >= 4 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    );
  }
  if (ext === ".webp") {
    return (
      buf.length >= 12 &&
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (ext === ".pdf") {
    return buf.length >= 5 && buf.subarray(0, 5).toString("ascii") === "%PDF-";
  }
  return false;
}

export async function checkFileSignature(req, res, next) {
  if (!req.file) {
    return next();
  }

  const ext = path.extname(req.file.filename).toLowerCase();
  const handle = await fs.open(req.file.path, "r");
  const buffer = Buffer.alloc(12);
  try {
    await handle.read(buffer, 0, 12, 0);
  } finally {
    await handle.close();
  }

  if (!matchesMagicBytes(buffer, ext)) {
    await fs.unlink(req.file.path).catch(() => {});
    throw new AppError("File content does not match its type", 400);
  }

  next();
}
