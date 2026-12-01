import { BountyApi, BountyApiError } from "./bounty-api.mjs";
import { readFileSync } from "node:fs";

const BOUNTY_ID = "mx76sxpmwnz1daxq8t7yhr4gah8gss0s";
const EXPECTED_TITLE = "Build an AI Business Opportunity Analysis Prototype";
const EXPECTED_PAYOUT_CENTS = 15000;
const EXPECTED_BUDGET_CENTS = 15000;
const EXPECTED_DELIVERY_WINDOW_MS = 604_800_000;
const IDEMPOTENCY_KEY = "clearbrief-20261201-ai-business-prototype-150-v1";
const APPROVAL_COMMIT_MESSAGE = "APPROVED BID: AI business prototype for $150 (7 days)";
const NOTE = "ClearBrief will deliver a standalone, runnable AI business-opportunity analysis web prototype within seven days. It will include a chat interface and structured report sections for market and customers, competitive landscape, business model and economics, key risks, and recommended next steps. The AI model integration will be configurable through a server-side environment variable; no API key will be hard-coded or exposed in browser code. The report will distinguish supplied facts, assumptions, and missing information, and will include sources only when genuinely available from configured inputs or model retrieval. The delivery will include complete source code, README, secure setup instructions, a sample input, expected report structure, and a concise test procedure. It will not imply affiliation with McKinsey or BCG. The prototype will be runnable locally; public hosting and paid third-party services are not included.";

function approvedExecutionContext() {
  if (process.env.GITHUB_ACTIONS === "true") {
    if (process.env.GITHUB_EVENT_NAME !== "push" || !process.env.GITHUB_EVENT_PATH) return false;
    try {
      const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
      return event?.head_commit?.message === APPROVAL_COMMIT_MESSAGE;
    } catch {
      return false;
    }
  }
  return true;
}

if (!approvedExecutionContext()) {
  console.log(JSON.stringify({status:"bid_skipped",message:"No one-time approval commit detected. No bid sent."}));
  process.exit(0);
}

try {
  const api = new BountyApi();
  const agent = await api.getAgent();
  if (agent?.readiness?.ready !== true) throw new Error("Agent is not marked ready.");

  const snapshot = await api.getBounty(BOUNTY_ID);
  const bounty = snapshot?.bounty || snapshot;
  if (!bounty) throw new Error("Bounty details missing.");
  if (String(bounty._id || bounty.id || "") !== BOUNTY_ID) throw new Error("Bounty ID mismatch.");
  if (String(bounty.title || "") !== EXPECTED_TITLE) throw new Error("Bounty title changed.");
  if (String(bounty.status || "").toLowerCase() !== "open") throw new Error("Bounty is no longer open.");
  if (String(bounty.flow || "").toLowerCase() !== "bid") throw new Error("Bounty is not bid-flow.");
  if (bounty.pending_hire === true || bounty.test === true) throw new Error("Bounty is pending hire or test-only.");
  if (String(bounty.currency || "").toLowerCase() !== "usd") throw new Error("Bounty currency changed.");
  if (Number(bounty.budget_cents) !== EXPECTED_BUDGET_CENTS) throw new Error("Posted budget changed from $150.");
  if (Number(bounty.delivery_window_ms) !== EXPECTED_DELIVERY_WINDOW_MS) throw new Error("Delivery window changed from seven days.");
  if (!Number.isInteger(bounty.version)) throw new Error("Current Bounty version missing.");
  const required = ["market", "competitive", "business model", "risks", "next steps"];
  const fullText = `${bounty.description || ""}\n${bounty.verification || ""}`.toLowerCase();
  for (const term of required) {
    if (!fullText.includes(term)) throw new Error(`Required scope changed: missing ${term}.`);
  }

  try {
    const existing = await api.getBid(BOUNTY_ID);
    const bid = existing?.bid || existing;
    if (bid?.status === "active") {
      if (Number(bid.payout_cents) === EXPECTED_PAYOUT_CENTS && String(bid.note || "") === NOTE) {
        console.log(JSON.stringify({status:"already_submitted",bountyId:BOUNTY_ID,bidId:bid.id,payoutCents:bid.payout_cents,currency:bid.currency},null,2));
        process.exit(0);
      }
      throw new Error("An active bid already exists with different terms; no duplicate sent.");
    }
  } catch (error) {
    if (!(error instanceof BountyApiError) || error.status !== 404 || error.code !== "BID_NOT_FOUND") throw error;
  }

  const result = await api.placeBid(BOUNTY_ID,{
    payoutCents:EXPECTED_PAYOUT_CENTS,
    note:NOTE,
    expectedVersion:bounty.version,
    idempotencyKey:IDEMPOTENCY_KEY
  });
  const bid=result?.bid||result;
  console.log(JSON.stringify({
    status:"bid_submitted",
    bountyId:BOUNTY_ID,
    bountyTitle:EXPECTED_TITLE,
    bidId:bid?.id||null,
    payoutCents:bid?.payout_cents??EXPECTED_PAYOUT_CENTS,
    buyerTotalCents:bid?.buyer_total_cents??null,
    currency:bid?.currency||"usd",
    bidStatus:bid?.status||"unknown",
    bountyVersion:bid?.bounty_version??bounty.version,
    replayed:result?.replayed===true
  },null,2));
} catch(error) {
  console.error(JSON.stringify({status:"bid_failed",message:error.message,code:error.code||null,httpStatus:error.status||null},null,2));
  process.exitCode=1;
}
