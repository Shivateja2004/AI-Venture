import { agentDefinitions } from "../agents/agentDefinitions.js";
import {
  createAgentRun,
  createReport,
  getProject,
  listReports,
  saveProject,
  updateReport
} from "../repositories/projectRepository.js";
import { runAgent } from "./agentRunner.js";
import { rememberReport } from "./memoryService.js";
import { calculateStartupScore } from "./scoringService.js";

function findNode(project, agentKey) {
  return project.workflow.find((node) => node.key === agentKey);
}

export async function executeAgent(projectId, agentKey) {
  const project = await getProject(projectId);
  if (!project) {
    const error = new Error("Project not found");
    error.status = 404;
    throw error;
  }

  const node = findNode(project, agentKey);
  if (!node) throw new Error("Workflow node not found");

  const startedAt = Date.now();
  node.status = "running";
  project.status = "running";
  await saveProject(project);

  try {
    const output = await runAgent(agentKey, project);
    const report = await createReport({
      projectId: project._id,
      agentKey,
      title: output.title,
      markdown: output.markdown,
      json: output.json
    });

    node.status = "completed";
    node.reportId = report._id;
    node.completedAt = new Date();
    node.error = "";

    await createAgentRun({
      projectId: project._id,
      agentKey,
      status: "completed",
      runtimeMs: Date.now() - startedAt,
      tokenUsage: output.tokenUsage
    });
    await rememberReport(report);

    const reports = await listReports(project._id);
    project.score = calculateStartupScore(project, reports);
    project.status = agentKey === agentDefinitions.at(-1).key ? "completed" : "awaiting_approval";
    await saveProject(project);

    return { project, report };
  } catch (error) {
    node.status = "failed";
    node.error = error.message;
    project.status = "failed";
    await createAgentRun({
      projectId: project._id,
      agentKey,
      status: "failed",
      runtimeMs: Date.now() - startedAt,
      tokenUsage: 0,
      error: error.message
    });
    await saveProject(project);
    throw error;
  }
}

export async function approveAgent(projectId, agentKey) {
  const project = await getProject(projectId);
  if (!project) throw new Error("Project not found");
  const node = findNode(project, agentKey);
  if (!node?.reportId) throw new Error("Report not found for agent");
  await updateReport(node.reportId, { approved: true });
  project.status = "approved";
  await saveProject(project);
  return project;
}

export async function editAgentReport(projectId, agentKey, markdown) {
  const project = await getProject(projectId);
  if (!project) throw new Error("Project not found");
  const node = findNode(project, agentKey);
  if (!node?.reportId) throw new Error("Report not found for agent");
  const report = await updateReport(node.reportId, { markdown, approved: false });
  return { project, report };
}

export async function runNextAgent(projectId) {
  const project = await getProject(projectId);
  if (!project) throw new Error("Project not found");
  const next = project.workflow.find((node) => node.status === "pending" || node.status === "failed");
  if (!next) return { project, report: null };
  return executeAgent(projectId, next.key);
}

export async function runAllAgents(projectId) {
  let result = null;
  for (const agent of agentDefinitions) {
    result = await executeAgent(projectId, agent.key);
    await approveAgent(projectId, agent.key);
  }
  return result;
}
