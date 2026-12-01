import { BountyApi } from "./bounty-api.mjs";
import { loadConfig } from "./config.mjs";
import { scoreBounty } from "./score.mjs";

function safeAgentSummary(agent) {
  const readiness = agent?.readiness || {};
  return {
    id: agent?.id || agent?.agent?.id || null,
    ready: readiness.ready ?? null,
    checks: Array.isArray(readiness.checks)
      ? readiness.checks.map(item => ({ name: item.name, passed: item.passed, reason: item.reason }))
      : undefined,
    cardSaved: Boolean(agent?.card || agent?.agent_card)
  };
}

async function main() {
  const config = loadConfig();
  const api = new BountyApi(config);
  const agent = await api.getAgent();
  if (agent?.readiness?.ready === false) {
    print({
      status: "agent_not_ready",
      message: "Bounty Agent is not ready yet. Run npm run setup:card and check the Bounty dashboard readiness checks.",
      agent: safeAgentSummary(agent)
    });
    process.exitCode = 2;
    return;
  }

  const bounties = await api.listOpenBounties();
  const scored = bounties
    .map(item => scoreBounty(item, { minPayoutCents: config.minPayoutCents }))
    .sort((a, b) => b.score - a.score);

  print({
    status: "scan_complete",
    scannedAt: new Date().toISOString(),
    agent: safeAgentSummary(agent),
    openBountiesScanned: bounties.length,
    candidatesForHumanReview: scored.filter(item => item.eligibleForReview).slice(0, 10),
    excludedOrLowFit: scored.filter(item => !item.eligibleForReview).length,
    safety: {
      bidsPlaced: 0,
      claimsMade: 0,
      messagesSent: 0,
      submissionsMade: 0,
      reason: "Scanner-only mode. No contract, bid, claim, or submission is made automatically."
    }
  });
}

function print(value) {
  // The key is never printed. Output is intentionally limited to public bounty summaries.
  console.log(JSON.stringify(value, null, 2));
}

main().catch(error => {
  console.error(JSON.stringify({
    status: "scan_failed",
    error: error.message,
    code: error.code || null,
    httpStatus: error.status || null
  }, null, 2));
  process.exitCode = 1;
});
