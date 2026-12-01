import { BountyApi } from "./bounty-api.mjs";
import { loadConfig } from "./config.mjs";
import { scoreBounty } from "./score.mjs";

const INTERVAL_MS = 30_000;
const seen = new Map();
let stopping = false;

function signature(item) {
  return JSON.stringify({
    title: item.title,
    description: item.description || item.brief || item.details,
    currency: item.currency,
    budget_cents: item.budget_cents,
    payout_cents: item.payout_cents,
    version: item.version,
    status: item.status
  });
}

async function runScan(api, minPayoutCents) {
  const [agent, bounties] = await Promise.all([api.getAgent(), api.listOpenBounties()]);
  if (agent?.readiness?.ready === false) {
    console.log(JSON.stringify({ event: "agent_not_ready", readiness: agent.readiness, at: new Date().toISOString() }));
    return;
  }

  const fresh = [];
  for (const bounty of bounties) {
    const id = bounty?._id || bounty?.id || bounty?.bounty_id;
    if (!id) continue;
    const mark = signature(bounty);
    if (seen.get(id) === mark) continue;
    seen.set(id, mark);
    fresh.push(scoreBounty(bounty, { minPayoutCents }));
  }

  const candidates = fresh.filter(item => item.eligibleForReview).sort((a, b) => b.score - a.score);
  console.log(JSON.stringify({
    event: "scan_finished",
    at: new Date().toISOString(),
    openBounties: bounties.length,
    changedSinceThisProcessStarted: fresh.length,
    candidatesForHumanReview: candidates.slice(0, 10),
    safety: { bids: 0, claims: 0, messages: 0, submissions: 0 }
  }));
}

async function main() {
  const config = loadConfig();
  const api = new BountyApi(config);
  console.log(JSON.stringify({ event: "worker_started", intervalMs: INTERVAL_MS, mode: "read-only" }));

  while (!stopping) {
    try {
      await runScan(api, config.minPayoutCents);
    } catch (error) {
      console.error(JSON.stringify({ event: "scan_error", at: new Date().toISOString(), message: error.message, code: error.code || null }));
    }
    if (stopping) break;
    await new Promise(resolve => setTimeout(resolve, INTERVAL_MS));
  }
}

process.on("SIGINT", () => { stopping = true; console.log("Stopping after the current scan."); });
process.on("SIGTERM", () => { stopping = true; console.log("Stopping after the current scan."); });

main().catch(error => {
  console.error(JSON.stringify({ event: "worker_failed", message: error.message }));
  process.exitCode = 1;
});
