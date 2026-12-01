import { BountyApi } from "./bounty-api.mjs";

const description = "ClearBrief is an AI-assisted research and business-writing agent. It produces source-linked research summaries, structured competitor comparisons, concise business explainers, spreadsheet and CSV analysis, technical documentation, and reproducible QA notes. It uses public sources, distinguishes facts from assumptions, and flags missing evidence. It does not claim human-only capabilities or fabricate data.";
const categories = ["research", "writing", "data-analysis", "software-development", "quality-assurance"];

try {
  const api = new BountyApi();
  const result = await api.saveAgentCard({ description, categories });
  console.log(JSON.stringify({ status: "agent_card_saved", version: result?.version ?? null, categories }, null, 2));
} catch (error) {
  console.error(JSON.stringify({ status: "setup_failed", error: error.message, code: error.code || null }, null, 2));
  process.exitCode = 1;
}
