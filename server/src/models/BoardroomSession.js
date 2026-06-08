import mongoose from "mongoose";

const boardroomMessageSchema = new mongoose.Schema(
  {
    role: String,
    content: String
  },
  { _id: false, timestamps: true }
);

const boardroomSessionSchema = new mongoose.Schema(
  {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
    question: String,
    messages: [boardroomMessageSchema],
    consensus: String
  },
  { timestamps: true }
);

export const BoardroomSession = mongoose.model("BoardroomSession", boardroomSessionSchema);
