export function calculateStartupScore(project, reports = []) {
  const text = `${project.idea} ${project.industry} ${project.targetUsers} ${reports.map((report) => report.markdown).join(" ")}`.toLowerCase();
  const signal = (words) => words.reduce((score, word) => score + (text.includes(word) ? 8 : 0), 50);

  const marketDemand = Math.min(95, signal(["urgent", "growing", "demand", "automation", "ai"]));
  const competition = Math.min(95, signal(["competitor", "differentiation", "gap", "niche"]));
  const revenuePotential = Math.min(95, signal(["subscription", "pricing", "revenue", "enterprise"]));
  const technicalFeasibility = Math.min(95, signal(["mvp", "architecture", "api", "database"]));
  const executionComplexity = Math.min(95, signal(["risk", "operations", "timeline", "budget"]));
  const overall = Math.round((marketDemand + revenuePotential + technicalFeasibility + (100 - Math.abs(competition - 65)) + (100 - Math.abs(executionComplexity - 60))) / 5);

  return {
    marketDemand,
    competition,
    revenuePotential,
    technicalFeasibility,
    executionComplexity,
    overall
  };
}
