import { listReports } from "../repositories/projectRepository.js";

export async function rememberReport(report) {
  return { stored: true, reportId: report._id, provider: "chroma-ready" };
}

export async function searchProjectMemory(projectId, query) {
  const reports = await listReports(projectId);
  const normalized = query.toLowerCase();
  return reports
    .filter((report) => report.markdown.toLowerCase().includes(normalized) || report.title.toLowerCase().includes(normalized))
    .slice(0, 5)
    .map((report) => ({ title: report.title, excerpt: report.markdown.slice(0, 240) }));
}
