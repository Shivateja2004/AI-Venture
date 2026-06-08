import mongoose from "mongoose";

const agentRunSchema = new mongoose.Schema(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
    agentKey: { type: String, required: true },
    status: String,
    runtimeMs: Number,
    tokenUsage: Number,
    error: String
  },
  { timestamps: true }
);

export const AgentRun = mongoose.model("AgentRun", agentRunSchema);
