import { env } from "../config/env.js";

export async function searchMarketSignals(query) {
  if (!env.tavilyApiKey) {
    return [
      `${query} demand is shaped by workflow automation, AI augmentation, and vertical SaaS buying patterns.`,
      "Early wedge opportunities often come from underserved operator teams with urgent manual research burden."
    ];
  }

  try {
    const response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: env.tavilyApiKey,
        query,
        max_results: 5,
        search_depth: "basic"
      })
    });
    const data = await response.json();
    return data.results?.map((result) => `${result.title}: ${result.content}`) || [];
  } catch {
    return [];
  }
}
