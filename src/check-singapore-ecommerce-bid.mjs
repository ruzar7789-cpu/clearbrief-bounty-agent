import { BountyApi, BountyApiError } from "./bounty-api.mjs";

const BOUNTY_ID = "mx76cjf7d9qqscbw9an1ct84dn8h2mzp";

async function main() {
  const api = new BountyApi();
  const [bountyResult, bidResult] = await Promise.all([
    api.getBounty(BOUNTY_ID),
    api.getBid(BOUNTY_ID).catch(error => {
      if (error instanceof BountyApiError && error.status === 404 && error.code === "BID_NOT_FOUND") return null;
      throw error;
    })
  ]);

  const bounty = bountyResult?.bounty || bountyResult;
  const bid = bidResult?.bid || bidResult;

  console.log(JSON.stringify({
    checkedAt: new Date().toISOString(),
    bountyId: BOUNTY_ID,
    bountyTitle: bounty?.title || "Research Singapore Ecommerce Brands and Revenue Estimates",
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
  }, null, 2));
}

main().catch(error => {
  console.error(JSON.stringify({
    status: "singapore_ecommerce_bid_status_check_failed",
    message: error.message,
    code: error.code || null,
    httpStatus: error.status || null
  }, null, 2));
  process.exitCode = 1;
});
