import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { getProject } from "../repositories/projectRepository.js";
import { sendProjectEmail } from "../services/emailService.js";
import { buildJsonExport, buildMarkdownExport, buildPdfBuffer } from "../services/exportService.js";

const router = express.Router();
router.use(requireAuth);

async function loadProject(req, res) {
  const project = await getProject(req.params.projectId);
  if (!project) {
    res.status(404).json({ message: "Project not found" });
    return null;
  }
  return project;
}

router.get("/:projectId/markdown", async (req, res, next) => {
  try {
    const project = await loadProject(req, res);
    if (!project) return;
    const markdown = await buildMarkdownExport(project);
    res.setHeader("Content-Type", "text/markdown");
    res.setHeader("Content-Disposition", `attachment; filename="${project.startupName}-blueprint.md"`);
    res.send(markdown);
  } catch (error) {
    next(error);
  }
});

router.get("/:projectId/json", async (req, res, next) => {
  try {
    const project = await loadProject(req, res);
    if (!project) return;
    res.json(await buildJsonExport(project));
  } catch (error) {
    next(error);
  }
});

router.get("/:projectId/pdf", async (req, res, next) => {
  try {
    const project = await loadProject(req, res);
    if (!project) return;
    const pdf = await buildPdfBuffer(project);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${project.startupName}-blueprint.pdf"`);
    res.send(pdf);
  } catch (error) {
    next(error);
  }
});

router.post("/:projectId/email", async (req, res, next) => {
  try {
    const project = await loadProject(req, res);
    if (!project) return;
    const result = await sendProjectEmail(project, req.body.email);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

export default router;
