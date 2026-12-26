import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";
import {
  parseWard,
  validateReport,
  validateReportStatus,
} from "../utils/validator.js";
import * as Report from "../models/reportModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid report id", 400);
  }
  return id;
}

export async function getReports(req, res) {
  const { ward, status, search } = req.query;
  const residentId = req.user.role === "admin" ? undefined : req.user.id;
  const parsedWard = ward ? parseWard(ward) : undefined;
  const reports = await Report.findAll({
    residentId,
    ward: parsedWard ?? undefined,
    status,
    search,
  });
  res.json(reports);
}

export async function getReportStats(req, res) {
  const stats = await Report.getStats();
  res.json(stats);
}

export async function getReportById(req, res) {
  const report = await Report.findById(parseId(req.params.id));
  if (!report) {
    throw new AppError("Report not found", 404);
  }
  if (req.user.role !== "admin" && report.resident_id !== req.user.id) {
    throw new AppError("You do not have permission to view this report", 403);
  }
  res.json(report);
}

export async function createReport(req, res) {
  const uploadedRelative = req.file ? `reports/${req.file.filename}` : null;

  try {
    const error = validateReport(req.body);
    if (error) {
      throw new AppError(error, 400);
    }

    const ward = parseWard(req.body.ward);
    const report = await Report.create({
      residentId: req.user.id,
      reporterName: req.user.name,
      ward,
      address: req.body.address.trim(),
      wasteType: req.body.wasteType,
      missedDate: req.body.missedDate.trim(),
      description: req.body.description.trim(),
      photoName: req.file
        ? req.file.originalname
        : typeof req.body.photoName === "string"
          ? req.body.photoName.trim()
          : null,
      photoPreview: uploadedRelative
        ? `/uploads/${uploadedRelative}`
        : typeof req.body.photoPreview === "string"
          ? req.body.photoPreview
          : null,
    });

    res.status(201).json(report);
  } catch (err) {
    if (uploadedRelative) {
      await removeUpload(uploadedRelative);
    }
    throw err;
  }
}

export async function updateReport(req, res) {
  const uploadedRelative = req.file ? `reports/${req.file.filename}` : null;

  try {
    const id = parseId(req.params.id);
    const existing = await Report.findById(id);
    if (!existing) {
      throw new AppError("Report not found", 404);
    }

    const isAdmin = req.user.role === "admin";
    if (!isAdmin && existing.resident_id !== req.user.id) {
      throw new AppError("You do not have permission to edit this report", 403);
    }
    if (!isAdmin && existing.status !== "Pending") {
      throw new AppError("Only pending reports can be edited by residents", 403);
    }
    if (!isAdmin && req.body?.status !== undefined) {
      throw new AppError("Only administrators can change report status", 403);
    }

    const error = validateReport(req.body);
    if (error) {
      throw new AppError(error, 400);
    }

    let updated = await Report.updateDetails(id, {
      ward: parseWard(req.body.ward),
      address: req.body.address.trim(),
      wasteType: req.body.wasteType,
      missedDate: req.body.missedDate.trim(),
      description: req.body.description.trim(),
      photoName: req.file
        ? req.file.originalname
        : typeof req.body.photoName === "string"
          ? req.body.photoName.trim()
          : null,
      photoPreview: uploadedRelative
        ? `/uploads/${uploadedRelative}`
        : typeof req.body.photoPreview === "string"
          ? req.body.photoPreview
          : null,
    });

    if (
      uploadedRelative &&
      existing.photo_preview?.startsWith("/uploads/reports/")
    ) {
      await removeUpload(existing.photo_preview.replace(/^\/uploads\//, ""));
    }

    if (isAdmin && req.body.status !== undefined) {
      const statusErr = validateReportStatus(req.body);
      if (statusErr) {
        throw new AppError(statusErr, 400);
      }
      updated = await Report.updateStatus(id, {
        status: req.body.status,
        latestUpdate:
          req.body.latestUpdate?.trim() ||
          `Status updated to ${req.body.status} by ${req.user.name}.`,
      });
    }

    res.json(updated);
  } catch (err) {
    if (uploadedRelative) {
      await removeUpload(uploadedRelative);
    }
    throw err;
  }
}

export async function updateReportStatus(req, res) {
  const id = parseId(req.params.id);
  const error = validateReportStatus(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const existing = await Report.findById(id);
  if (!existing) {
    throw new AppError("Report not found", 404);
  }

  const defaultNotes = {
    Pending: "Returned to pending queue.",
    "Under review": `Ward team notified by ${req.user.name}.`,
    Resolved: `Marked resolved by ${req.user.name}.`,
  };

  const updated = await Report.updateStatus(id, {
    status: req.body.status,
    latestUpdate:
      req.body.latestUpdate?.trim() || defaultNotes[req.body.status],
  });

  res.json(updated);
}

export async function deleteReport(req, res) {
  const id = parseId(req.params.id);
  const existing = await Report.findById(id);
  if (!existing) {
    throw new AppError("Report not found", 404);
  }

  const isAdmin = req.user.role === "admin";
  if (!isAdmin && existing.resident_id !== req.user.id) {
    throw new AppError("You do not have permission to delete this report", 403);
  }
  if (!isAdmin && existing.status !== "Pending") {
    throw new AppError(
      "Only pending reports can be deleted by residents",
      403,
    );
  }

  const deleted = await Report.remove(id);
  if (deleted?.photo_preview?.startsWith("/uploads/reports/")) {
    await removeUpload(deleted.photo_preview.replace(/^\/uploads\//, ""));
  }
  res.json({ message: "Report deleted", report: deleted });
}
