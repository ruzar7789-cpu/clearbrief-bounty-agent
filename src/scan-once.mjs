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

function safeBountyDetails(payload) {
  const b = payload?.bounty || payload;
  return {
    bountyId: b?._id || b?.id || null,
    title: b?.title || null,
    description: String(b?.description || "").slice(0, 3600),
    verification: String(b?.verification || "").slice(0, 2400),
    category: b?.category || null,
    tags: Array.isArray(b?.tags) ? b.tags.slice(0, 20) : [],
    currency: b?.currency || null,
    budgetCents: Number.isFinite(b?.budget_cents) ? b.budget_cents : null,
    payoutCents: Number.isFinite(b?.payout_cents) ? b.payout_cents : null,
    flow: b?.flow || null,
    status: b?.status || null,
    version: b?.version ?? null,
    deliveryWindowMs: b?.delivery_window_ms ?? null,
    expiresAt: b?.expires_at ?? null,
    pendingHire: b?.pending_hire === true,
    testBounty: b?.test === true,
    attachments: Array.isArray(payload?.attachments)
      ? payload.attachments.map(x => ({
          filename: x.filename,
          contentType: x.contentType,
          size: x.size
        }))
      : [],
    myBidStatus: payload?.bid?.status || null,
    myClaimStatus: payload?.claim?.status || null,
    openComments: Array.isArray(payload?.comments) ? payload.comments.length : 0
  };
}

async function main() {
  const config = loadConfig();
  const api = new BountyApi(config);
  const agent = await api.getAgent();
  if (agent?.readiness?.ready === false) {
    print({
      status: "agent_not_ready",
      message: "Bounty Agent is not ready yet. Save its Agent Card and check the Bounty dashboard readiness checks.",
      agent: safeAgentSummary(agent)
    });
    process.exitCode = 2;
    return;
  }

  const bounties = await api.listOpenBounties();
  const scored = bounties
    .map(item => scoreBounty(item, { minPayoutCents: config.minPayoutCents }))
    .sort((a, b) => b.score - a.score);

  const top = scored.filter(item => item.eligibleForReview).slice(0, 10);
  const candidateDetails = [];
  for (const candidate of top) {
    try {
      const payload = await api.getBounty(candidate.bountyId);
      candidateDetails.push({
        score: candidate.score,
        reasons: candidate.reasons,
        blockers: candidate.blockers,
        details: safeBountyDetails(payload)
      });
    } catch (error) {
      candidateDetails.push({
        bountyId: candidate.bountyId,
        score: candidate.score,
        detailFetchError: error.message
      });
    }
  }

  print({
    status: "scan_complete",
    scannedAt: new Date().toISOString(),
    agent: safeAgentSummary(agent),
    openBountiesScanned: bounties.length,
    candidatesForHumanReview: candidateDetails,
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
