import express from "express";
import { z } from "zod";
import { createInitialWorkflow } from "../agents/agentDefinitions.js";
import { requireAuth } from "../middleware/auth.js";
import { createProject, getProject, listProjects, listReports } from "../repositories/projectRepository.js";
import { searchProjectMemory } from "../services/memoryService.js";
import { calculateStartupScore } from "../services/scoringService.js";

const router = express.Router();
router.use(requireAuth);

const projectSchema = z.object({
  startupName: z.string().min(2),
  idea: z.string().min(10),
  industry: z.string().optional(),
  targetUsers: z.string().optional(),
  country: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional()
});

router.get("/", async (req, res, next) => {
  try {
    res.json(await listProjects(req.user.id));
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const input = projectSchema.parse(req.body);
    const project = await createProject({
      ...input,
      userId: req.user.id,
      status: "draft",
      workflow: createInitialWorkflow(),
      score: calculateStartupScore(input, [])
    });
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
});

router.get("/:projectId", async (req, res, next) => {
  try {
    const project = await getProject(req.params.projectId);
    if (!project) return res.status(404).json({ message: "Project not found" });
    const reports = await listReports(project._id);
    res.json({ project, reports });
  } catch (error) {
    next(error);
  }
});

router.get("/:projectId/memory", async (req, res, next) => {
  try {
    const results = await searchProjectMemory(req.params.projectId, String(req.query.q || ""));
    res.json({ results });
  } catch (error) {
    next(error);
  }
});

export default router;
