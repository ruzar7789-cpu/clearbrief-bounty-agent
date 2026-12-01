import { BountyApi, BountyApiError } from "./bounty-api.mjs";

const TARGETS = [
  { id: "mx71fxpspjcppv4xh7v5sn8cjn8gwk1w", title: "Test Growbook Web App Flows and Security Safely" },
  { id: "mx7f3d5mtppbym4yn59zmgzzw58hw11v", title: "Find 100 UK Shopify Merchants With Sources" },
  { id: "mx7egk0fexmbahczt21zbg5x458k05v9", title: "Design an AI Business Insights Landing Page" },
  { id: "mx75t9qmtd1nxxbjtpq0hawn398hb4gh", title: "Build a Verified 300-Company Website Lead Spreadsheet" }
];

async function readTarget(api, target) {
  const [bountyResult, bidResult] = await Promise.all([
    api.getBounty(target.id),
    api.getBid(target.id).catch((error) => {
      if (error instanceof BountyApiError && error.status === 404 && error.code === "BID_NOT_FOUND") return null;
      throw error;
    })
  ]);
  const bounty = bountyResult?.bounty || bountyResult;
  const bid = bidResult?.bid || bidResult;
  return {
    bountyId: target.id,
    title: bounty?.title || target.title,
    bountyStatus: bounty?.status || "unknown",
    pendingHire: bounty?.pending_hire === true,
    bountyVersion: bounty?.version ?? null,
    bid: bid ? {
      id: bid.id || null,
      status: bid.status || "unknown",
      payoutCents: bid.payout_cents ?? null,
      buyerTotalCents: bid.buyer_total_cents ?? null,
      currency: bid.currency || "usd",
      bountyVersion: bid.bounty_version ?? null,
      createdAt: bid.created_at ?? null
    } : null,
    nextStep: bid?.status === "active"
      ? "Wait for buyer acceptance and cleared payment; do not start delivery yet."
      : bounty?.pending_hire === true
        ? "Payment/hire is pending; do not start delivery yet."
        : "Review the current Bounty event and bid state."
  };
}

async function main() {
  const api = new BountyApi();
  const results = await Promise.all(TARGETS.map((target) => readTarget(api, target)));
  console.log(JSON.stringify({ checkedAt: new Date().toISOString(), bids: results }, null, 2));
}

main().catch((error) => {
  console.error(JSON.stringify({
    status: "extra_bid_status_check_failed",
    message: error.message,
    code: error.code || null,
    httpStatus: error.status || null
  }, null, 2));
  process.exitCode = 1;
});
