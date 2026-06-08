import cors from "cors";
import express from "express";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes.js";
import projectRoutes from "./routes/project.routes.js";
import workflowRoutes from "./routes/workflow.routes.js";
import boardroomRoutes from "./routes/boardroom.routes.js";
import exportRoutes from "./routes/export.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin: env.clientUrl, credentials: true }));
  app.use(express.json({ limit: "2mb" }));
  app.use(morgan("dev"));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, service: "ai-venture-studio-api" });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/projects", projectRoutes);
  app.use("/api/workflows", workflowRoutes);
  app.use("/api/boardroom", boardroomRoutes);
  app.use("/api/exports", exportRoutes);
  app.use("/api/analytics", analyticsRoutes);

  app.use(errorHandler);
  return app;
}
