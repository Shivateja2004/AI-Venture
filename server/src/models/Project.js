import mongoose from "mongoose";

const startupScoreSchema = new mongoose.Schema(
  {
    marketDemand: Number,
    competition: Number,
    revenuePotential: Number,
    technicalFeasibility: Number,
    executionComplexity: Number,
    overall: Number
  },
  { _id: false }
);

const workflowNodeSchema = new mongoose.Schema(
  {
    key: String,
    label: String,
    status: { type: String, enum: ["pending", "running", "completed", "failed"], default: "pending" },
    reportId: String,
    completedAt: Date,
    error: String
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    startupName: { type: String, required: true },
    idea: { type: String, required: true },
    industry: String,
    targetUsers: String,
    country: String,
    budget: String,
    timeline: String,
    status: { type: String, default: "draft" },
    score: startupScoreSchema,
    workflow: [workflowNodeSchema]
  },
  { timestamps: true }
);

export const Project = mongoose.model("Project", projectSchema);
