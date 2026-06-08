import { createBoardroomSession, getProject } from "../repositories/projectRepository.js";
import { askOllama } from "./ollamaService.js";

const personas = [
  ["CEO Agent", "Focus on strategic clarity, customer urgency, and sequencing."],
  ["CTO Agent", "Focus on feasibility, technical risk, and build path."],
  ["CFO Agent", "Focus on margins, burn, pricing, and capital efficiency."],
  ["CMO Agent", "Focus on positioning, channels, and acquisition loops."],
  ["VC Agent", "Focus on venture scale, defensibility, and investor risk."]
];

export async function runBoardroom(projectId, question) {
  const project = projectId ? await getProject(projectId) : null;
  const context = project ? `${project.startupName}: ${project.idea}` : "General startup idea discussion";

  const messages = [];
  for (const [role, lens] of personas) {
    const prompt = `${role}: ${lens}
Context: ${context}
Question: ${question}
Give a direct boardroom-style opinion in 2-3 sentences.`;
    const generated = await askOllama(prompt);
    messages.push({
      role,
      content: generated || `${role.replace(" Agent", "")} view: ${question} is worth testing if it creates a sharper buyer, faster feedback, and a clearer revenue path. ${lens}`
    });
  }

  const consensus =
    "Consensus: run a focused validation sprint before committing. Define the buyer segment, success metric, budget guardrail, and one reason to stop if evidence is weak.";

  return createBoardroomSession({ projectId, question, messages, consensus });
}
