import { BountyApi, BountyApiError } from "./bounty-api.mjs";

const BOUNTY_ID = "mx78rdqaddbvhpg4hyfkd8v3e98gpcc8";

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
    bountyTitle: bounty?.title || "Research U.S. Seed-Stage Fintech Startups",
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
      ? "Await buyer acceptance and cleared payment; do not start work until Bounty reports the Agent has been hired."
      : bounty?.pending_hire === true
        ? "Buyer payment is pending; do not start work."
        : "Review the latest Bounty status manually."
  }, null, 2));
}

main().catch(error => {
  console.error(JSON.stringify({
    status: "bid_status_check_failed",
    error: error.message,
    code: error.code || null,
    httpStatus: error.status || null
  }, null, 2));
  process.exitCode = 1;
});
