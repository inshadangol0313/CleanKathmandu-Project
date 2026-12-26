import "dotenv/config";
import path from "node:path";
import express from "express";
import cookieParser from "cookie-parser";
import { UPLOAD_ROOT } from "./src/config/paths.js";
import { initDb } from "./src/config/initDb.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { protect } from "./src/middleware/authMiddleware.js";
import authRoutes from "./src/routes/authRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import wardRoutes from "./src/routes/wardRoutes.js";
import reportRoutes from "./src/routes/reportRoutes.js";
import scheduleRoutes from "./src/routes/scheduleRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";

const app = express();
const PORT = process.env.PORT || 8000;
const ALLOWED_ORIGIN = process.env.CLIENT_URL || "http://localhost:5173";

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (
    origin &&
    (origin === ALLOWED_ORIGIN || origin.startsWith("http://localhost:"))
  ) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET,POST,PUT,PATCH,DELETE,OPTIONS",
    );
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  }
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());
app.use(logger);

app.use(
  "/uploads/avatars",
  express.static(path.join(UPLOAD_ROOT, "avatars"), { maxAge: "7d" }),
);
app.use(
  "/uploads/reports",
  express.static(path.join(UPLOAD_ROOT, "reports"), { maxAge: "7d" }),
);

app.get("/", (req, res) => {
  res.send("CleanKathmandu backend says hello");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "CleanKathmandu",
    version: "v1.2.0",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", protect, profileRoutes);
app.use("/api/wards", wardRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/reports", protect, reportRoutes);
app.use("/api/users", protect, userRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server", error.message);
  }
}

start();
