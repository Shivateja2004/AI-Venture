import express from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { approveAgent, editAgentReport, executeAgent, runAllAgents, runNextAgent } from "../services/workflowService.js";

const router = express.Router();
router.use(requireAuth);

router.post("/:projectId/next", async (req, res, next) => {
  try {
    res.json(await runNextAgent(req.params.projectId));
  } catch (error) {
    next(error);
  }
});

router.post("/:projectId/auto", async (req, res, next) => {
  try {
    res.json(await runAllAgents(req.params.projectId));
  } catch (error) {
    next(error);
  }
});

router.post("/:projectId/agents/:agentKey/run", async (req, res, next) => {
  try {
    res.json(await executeAgent(req.params.projectId, req.params.agentKey));
  } catch (error) {
    next(error);
  }
});

router.post("/:projectId/agents/:agentKey/approve", async (req, res, next) => {
  try {
    res.json(await approveAgent(req.params.projectId, req.params.agentKey));
  } catch (error) {
    next(error);
  }
});

router.post("/:projectId/agents/:agentKey/edit", async (req, res, next) => {
  try {
    const body = z.object({ markdown: z.string().min(1) }).parse(req.body);
    res.json(await editAgentReport(req.params.projectId, req.params.agentKey, body.markdown));
  } catch (error) {
    next(error);
  }
});

export default router;
