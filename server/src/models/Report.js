import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true },
    agentKey: { type: String, required: true },
    title: { type: String, required: true },
    markdown: { type: String, required: true },
    json: { type: Object, default: {} },
    version: { type: Number, default: 1 },
    approved: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Report = mongoose.model("Report", reportSchema);
