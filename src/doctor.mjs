import { loadConfig } from "./config.mjs";
import { BountyApi } from "./bounty-api.mjs";

try {
  const config = loadConfig();
  if (!config.apiKey) throw new Error("BOUNTY_AGENT_API_KEY is missing.");
  const api = new BountyApi(config);
  const agent = await api.getAgent();
  console.log(JSON.stringify({
    status: agent?.readiness?.ready ? "ready" : "needs_attention",
    apiKeyPresent: true,
    agentId: agent?.id || agent?.agent?.id || null,
    readiness: agent?.readiness || null
  }, null, 2));
} catch (error) {
  console.error(JSON.stringify({ status: "check_failed", error: error.message, code: error.code || null }, null, 2));
  process.exitCode = 1;
}
