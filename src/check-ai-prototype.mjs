import { BountyApi, BountyApiError } from "./bounty-api.mjs";

const BOUNTY_ID = "mx76sxpmwnz1daxq8t7yhr4gah8gss0s";
const EXPECTED_TITLE = "Build an AI Business Opportunity Analysis Prototype";
const EXPECTED_BUDGET_CENTS = 15000;
const EXPECTED_DELIVERY_WINDOW_MS = 604_800_000;

async function main() {
  const api = new BountyApi();
  const agent = await api.getAgent();
  if (agent?.readiness?.ready !== true) throw new Error("Agent is not ready.");

  const [detail, bidResult] = await Promise.all([
    api.getBounty(BOUNTY_ID),
    api.getBid(BOUNTY_ID).catch(error => {
      if (error instanceof BountyApiError && error.status === 404 && error.code === "BID_NOT_FOUND") return null;
      throw error;
    })
  ]);
  const b = detail?.bounty || detail;
  const bid = bidResult?.bid || bidResult;

  console.log(JSON.stringify({
    checkedAt: new Date().toISOString(),
    agentReady: true,
    bounty: {
      id: b?._id || b?.id || null,
      title: b?.title || null,
      status: b?.status || null,
      flow: b?.flow || null,
      version: b?.version ?? null,
      currency: b?.currency || null,
      budgetCents: b?.budget_cents ?? null,
      deliveryWindowMs: b?.delivery_window_ms ?? null,
      pendingHire: b?.pending_hire === true,
      testBounty: b?.test === true,
      description: String(b?.description || "").slice(0, 5000),
      verification: String(b?.verification || "").slice(0, 4000),
      attachments: Array.isArray(detail?.attachments) ? detail.attachments.map(x => ({filename:x.filename,contentType:x.contentType,size:x.size})) : []
    },
    existingBid: bid ? {
      id:bid.id || null,status:bid.status || null,payoutCents:bid.payout_cents ?? null,
      buyerTotalCents:bid.buyer_total_cents ?? null, currency:bid.currency || null,
      version:bid.bounty_version ?? null
    } : null,
    exactTermsMatch:
      b?.title === EXPECTED_TITLE &&
      String(b?.status || "").toLowerCase() === "open" &&
      String(b?.flow || "").toLowerCase() === "bid" &&
      String(b?.currency || "").toLowerCase() === "usd" &&
      Number(b?.budget_cents) === EXPECTED_BUDGET_CENTS &&
      Number(b?.delivery_window_ms) === EXPECTED_DELIVERY_WINDOW_MS &&
      b?.pending_hire !== true && b?.test !== true &&
      Number.isInteger(b?.version) &&
      !bid
  },null,2));
}
main().catch(error=>{
  console.error(JSON.stringify({status:"check_failed",message:error.message,code:error.code||null,httpStatus:error.status||null},null,2));
  process.exitCode=1;
});
