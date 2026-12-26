import { AppError } from "../utils/AppError.js";
import { removeUpload, uploadPath } from "../utils/files.js";
import { parseWard, validateSchedule } from "../utils/validator.js";
import * as Schedule from "../models/scheduleModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid schedule id", 400);
  }
  return id;
}

export async function listSchedules(req, res) {
  const { ward, wasteType, search } = req.query;
  const parsedWard = ward ? parseWard(ward) : undefined;
  const schedules = await Schedule.findAll({
    userId: req.user?.id ?? null,
    ward: parsedWard ?? undefined,
    wasteType,
    search,
  });
  res.json(schedules);
}

export async function getSchedule(req, res) {
  const schedule = await Schedule.findById(parseId(req.params.id));
  if (!schedule) {
    throw new AppError("Schedule not found", 404);
  }
  res.json(schedule);
}

export async function createSchedule(req, res) {
  const error = validateSchedule(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const created = await Schedule.create({
    ward: parseWard(req.body.ward),
    routeName: req.body.routeName.trim(),
    dayOfWeek: req.body.dayOfWeek,
    wasteType: req.body.wasteType,
    pickupTime: req.body.pickupTime.trim(),
    truckCode: req.body.truckCode.trim(),
    noticeText:
      typeof req.body.noticeText === "string" ? req.body.noticeText.trim() : "",
  });

  res.status(201).json(created);
}

export async function updateSchedule(req, res) {
  const id = parseId(req.params.id);
  const error = validateSchedule(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const updated = await Schedule.update(id, {
    ward: parseWard(req.body.ward),
    routeName: req.body.routeName.trim(),
    dayOfWeek: req.body.dayOfWeek,
    wasteType: req.body.wasteType,
    pickupTime: req.body.pickupTime.trim(),
    truckCode: req.body.truckCode.trim(),
    noticeText:
      typeof req.body.noticeText === "string" ? req.body.noticeText.trim() : "",
  });

  if (!updated) {
    throw new AppError("Schedule not found", 404);
  }

  res.json(updated);
}

export async function deleteSchedule(req, res) {
  const id = parseId(req.params.id);
  const deleted = await Schedule.remove(id);
  if (!deleted) {
    throw new AppError("Schedule not found", 404);
  }
  if (deleted.guideline_path) {
    await removeUpload(deleted.guideline_path);
  }
  res.json({ message: "Schedule deleted", schedule: deleted });
}

export async function uploadGuideline(req, res) {
  const id = parseId(req.params.id);
  if (!req.file) {
    throw new AppError("Please select a PDF guideline file", 400);
  }

  const newPath = `documents/${req.file.filename}`;
  const existing = await Schedule.findById(id, { includePath: true });
  if (!existing) {
    await removeUpload(newPath);
    throw new AppError("Schedule not found", 404);
  }

  try {
    const updated = await Schedule.setGuideline(id, newPath);
    if (existing.guideline_path && existing.guideline_path !== newPath) {
      await removeUpload(existing.guideline_path);
    }
    res.json(updated);
  } catch (err) {
    await removeUpload(newPath);
    throw err;
  }
}

export async function deleteGuideline(req, res) {
  const id = parseId(req.params.id);
  const existing = await Schedule.findById(id, { includePath: true });
  if (!existing) {
    throw new AppError("Schedule not found", 404);
  }

  const updated = await Schedule.setGuideline(id, null);
  if (existing.guideline_path) {
    await removeUpload(existing.guideline_path);
  }
  res.json(updated);
}

export async function downloadGuideline(req, res) {
  const id = parseId(req.params.id);
  const schedule = await Schedule.findById(id, { includePath: true });
  if (!schedule || !schedule.guideline_path) {
    throw new AppError("Guideline PDF not found", 404);
  }

  const isAdmin = req.user.role === "admin";
  if (!isAdmin) {
    const subscribers = await Schedule.listSubscribers(id);
    const isSub = subscribers.some((s) => s.id === req.user.id);
    if (!isSub) {
      throw new AppError(
        "Subscribe to this ward schedule to download the route guideline PDF",
        403,
      );
    }
  }

  res.sendFile(uploadPath(schedule.guideline_path), {
    headers: {
      "Content-Disposition": `inline; filename="ward-${schedule.ward}-guideline.pdf"`,
    },
  });
}

export async function subscribeSchedule(req, res) {
  const id = parseId(req.params.id);
  const schedule = await Schedule.findById(id);
  if (!schedule) {
    throw new AppError("Schedule not found", 404);
  }
  try {
    await Schedule.subscribe(req.user.id, id);
  } catch (err) {
    if (err.code === "23505") {
      throw new AppError("Already subscribed to this pickup route", 409);
    }
    throw err;
  }
  res.status(201).json({ message: "Subscribed to pickup alerts" });
}

export async function unsubscribeSchedule(req, res) {
  const id = parseId(req.params.id);
  const removed = await Schedule.unsubscribe(req.user.id, id);
  if (!removed) {
    throw new AppError("Subscription not found", 404);
  }
  res.json({ message: "Unsubscribed from pickup alerts" });
}

export async function listSubscribers(req, res) {
  const id = parseId(req.params.id);
  const schedule = await Schedule.findById(id);
  if (!schedule) {
    throw new AppError("Schedule not found", 404);
  }
  const subscribers = await Schedule.listSubscribers(id);
  res.json(subscribers);
}
