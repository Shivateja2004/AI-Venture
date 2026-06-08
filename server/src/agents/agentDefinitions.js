export const agentDefinitions = [
  {
    key: "market",
    label: "Market Research Agent",
    output: "market_report.md",
    responsibilities: ["TAM", "SAM", "SOM", "Market Trends", "Industry Analysis"]
  },
  {
    key: "competitor",
    label: "Competitor Analysis Agent",
    output: "competitor_report.md",
    responsibilities: ["Competitor Discovery", "Feature Comparison", "Pricing Comparison", "SWOT Analysis"]
  },
  {
    key: "opportunity",
    label: "Opportunity Discovery Agent",
    output: "opportunity_report.md",
    responsibilities: ["Market Gaps", "Underserved Segments", "Niche Discovery"]
  },
  {
    key: "product",
    label: "Product Strategy Agent",
    output: "product_strategy.md",
    responsibilities: ["User Personas", "User Stories", "MVP Definition", "Feature Prioritization"]
  },
  {
    key: "prd",
    label: "PRD Agent",
    output: "prd.md",
    responsibilities: ["Product Requirement Document"]
  },
  {
    key: "architecture",
    label: "Technical Architect Agent",
    output: "architecture.md",
    responsibilities: ["System Design", "Folder Structure", "Database Schema", "API Contracts"]
  },
  {
    key: "revenue",
    label: "Revenue Model Agent",
    output: "revenue_model.md",
    responsibilities: ["Pricing Models", "Revenue Streams", "Subscription Plans"]
  },
  {
    key: "financial",
    label: "Financial Forecast Agent",
    output: "financials.md",
    responsibilities: ["Cost Forecast", "Revenue Forecast", "Break-even Analysis"]
  },
  {
    key: "gtm",
    label: "GTM Agent",
    output: "gtm.md",
    responsibilities: ["Launch Plan", "Marketing Channels", "Acquisition Strategy"]
  },
  {
    key: "investor",
    label: "Investor Agent",
    output: "investor_report.md",
    responsibilities: ["Startup Score", "Investment Readiness", "Risks"]
  },
  {
    key: "pitch",
    label: "Pitch Deck Agent",
    output: "pitch_deck.md",
    responsibilities: ["10-15 pitch deck slides"]
  }
];

export function createInitialWorkflow() {
  return agentDefinitions.map((agent) => ({
    key: agent.key,
    label: agent.label,
    status: "pending",
    reportId: "",
    completedAt: null,
    error: ""
  }));
}
