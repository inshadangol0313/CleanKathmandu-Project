import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

export function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  req.userId = decoded.id;
  next();
}

export function requireRole(...roles) {
  return async (req, res, next) => {
    const user = await findById(req.userId);
    if (!user || !roles.includes(user.role)) {
      throw new AppError("Forbidden: insufficient permissions", 403);
    }
    req.user = user;
    next();
  };
}
