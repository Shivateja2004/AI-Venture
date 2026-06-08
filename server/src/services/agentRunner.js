import { agentDefinitions } from "../agents/agentDefinitions.js";
import { askOllama } from "./ollamaService.js";
import { searchMarketSignals } from "./searchService.js";

function fallbackReport(agent, project, signals) {
  const context = [
    `Startup: ${project.startupName}`,
    `Idea: ${project.idea}`,
    `Industry: ${project.industry || "Not specified"}`,
    `Target users: ${project.targetUsers || "Not specified"}`,
    `Country: ${project.country || "Global"}`,
    `Budget: ${project.budget || "Not specified"}`,
    `Timeline: ${project.timeline || "Not specified"}`
  ].join("\n");

  const sections = agent.responsibilities
    .map((item) => `## ${item}\n\n- Primary observation: ${project.startupName} should validate this area with customer interviews and lightweight market tests.\n- Working assumption: ${signals[0] || "The market rewards focused execution and measurable buyer value."}\n- Recommended action: define a measurable success metric and owner for this workstream.`)
    .join("\n\n");

  return `# ${agent.label}\n\n${context}\n\n${sections}\n\n## Next Decision\n\nApprove this report if the direction is credible, edit it if the positioning needs nuance, or regenerate after changing the startup inputs.`;
}

export async function runAgent(agentKey, project) {
  const agent = agentDefinitions.find((item) => item.key === agentKey);
  if (!agent) {
    const error = new Error("Unknown agent");
    error.status = 404;
    throw error;
  }

  const signals = await searchMarketSignals(`${project.industry} ${project.idea}`);
  const prompt = `You are the ${agent.label} for AI Venture Studio. Generate a concise investor-ready markdown report.

Startup context:
Name: ${project.startupName}
Idea: ${project.idea}
Industry: ${project.industry}
Target users: ${project.targetUsers}
Country: ${project.country}
Budget: ${project.budget}
Timeline: ${project.timeline}

Responsibilities:
${agent.responsibilities.map((item) => `- ${item}`).join("\n")}

Market/search signals:
${signals.map((item) => `- ${item}`).join("\n")}

Return markdown only.`;

  const generated = await askOllama(prompt);
  const markdown = generated || fallbackReport(agent, project, signals);

  return {
    title: agent.label,
    agentKey,
    markdown,
    json: {
      outputFile: agent.output,
      responsibilities: agent.responsibilities,
      generatedWith: generated ? "ollama" : "fallback"
    },
    tokenUsage: Math.ceil(prompt.length / 4) + Math.ceil(markdown.length / 4)
  };
}
