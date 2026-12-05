import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import authRoutes from "./src/routes/authRoutes.js";
import wardRoutes from "./src/routes/wardRoutes.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());
app.use(logger);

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
    version: "v1.0.0",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/wards", wardRoutes);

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
