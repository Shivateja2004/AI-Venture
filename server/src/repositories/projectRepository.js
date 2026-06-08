import { AgentRun } from "../models/AgentRun.js";
import { BoardroomSession } from "../models/BoardroomSession.js";
import { Project } from "../models/Project.js";
import { Report } from "../models/Report.js";
import { isDbAvailable } from "./state.js";
import { id, memory, nowIso } from "./memoryStore.js";

export async function createProject(payload) {
  if (isDbAvailable()) return Project.create(payload);
  const project = { _id: id(), ...payload, createdAt: nowIso(), updatedAt: nowIso() };
  memory.projects.push(project);
  return project;
}

export async function listProjects(userId) {
  if (isDbAvailable()) return Project.find({ userId }).sort({ updatedAt: -1 });
  return memory.projects.filter((project) => project.userId === userId).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function getProject(projectId) {
  if (isDbAvailable()) return Project.findById(projectId);
  return memory.projects.find((project) => String(project._id) === String(projectId)) || null;
}

export async function saveProject(project) {
  if (isDbAvailable()) return project.save();
  project.updatedAt = nowIso();
  return project;
}

export async function createReport(payload) {
  if (isDbAvailable()) return Report.create(payload);
  const report = { _id: id(), approved: false, version: 1, ...payload, createdAt: nowIso(), updatedAt: nowIso() };
  memory.reports.push(report);
  return report;
}

export async function updateReport(reportId, patch) {
  if (isDbAvailable()) return Report.findByIdAndUpdate(reportId, patch, { new: true });
  const report = memory.reports.find((item) => String(item._id) === String(reportId));
  if (!report) return null;
  Object.assign(report, patch, { updatedAt: nowIso() });
  return report;
}

export async function getReport(reportId) {
  if (isDbAvailable()) return Report.findById(reportId);
  return memory.reports.find((report) => String(report._id) === String(reportId)) || null;
}

export async function listReports(projectId) {
  if (isDbAvailable()) return Report.find({ projectId }).sort({ createdAt: 1 });
  return memory.reports.filter((report) => String(report.projectId) === String(projectId));
}

export async function createAgentRun(payload) {
  if (isDbAvailable()) return AgentRun.create(payload);
  const run = { _id: id(), ...payload, createdAt: nowIso(), updatedAt: nowIso() };
  memory.agentRuns.push(run);
  return run;
}

export async function listAgentRuns() {
  if (isDbAvailable()) return AgentRun.find({});
  return memory.agentRuns;
}

export async function createBoardroomSession(payload) {
  if (isDbAvailable()) return BoardroomSession.create(payload);
  const session = { _id: id(), ...payload, createdAt: nowIso(), updatedAt: nowIso() };
  memory.boardroomSessions.push(session);
  return session;
}
