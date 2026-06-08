import express from "express";
import { requireAuth } from "../middleware/auth.js";
import { listAgentRuns, listProjects } from "../repositories/projectRepository.js";

const router = express.Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const projects = await listProjects(req.user.id);
    const runs = await listAgentRuns();
    const completed = runs.filter((run) => run.status === "completed");
    const tokenUsage = runs.reduce((sum, run) => sum + (run.tokenUsage || 0), 0);
    const averageRuntime = completed.length
      ? Math.round(completed.reduce((sum, run) => sum + (run.runtimeMs || 0), 0) / completed.length)
      : 0;
    const mostUsedAgents = Object.entries(
      runs.reduce((acc, run) => {
        acc[run.agentKey] = (acc[run.agentKey] || 0) + 1;
        return acc;
      }, {})
    ).map(([agentKey, count]) => ({ agentKey, count }));

    res.json({
      projects: projects.length,
      agentRuns: runs.length,
      completionRate: runs.length ? Math.round((completed.length / runs.length) * 100) : 0,
      tokenUsage,
      averageRuntime,
      mostUsedAgents
    });
  } catch (error) {
    next(error);
  }
});

export default router;
