import express from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { runBoardroom } from "../services/boardroomService.js";

const router = express.Router();
router.use(requireAuth);

router.post("/", async (req, res, next) => {
  try {
    const input = z.object({ projectId: z.string().optional(), question: z.string().min(4) }).parse(req.body);
    res.status(201).json(await runBoardroom(input.projectId, input.question));
  } catch (error) {
    next(error);
  }
});

export default router;
