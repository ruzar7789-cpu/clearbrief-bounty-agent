import { BountyApi, BountyApiError } from "./bounty-api.mjs";
import { readFileSync } from "node:fs";

function parseArgs(argv) {
  const result = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith("--")) continue;
    const key = arg.slice(2);
    result[key] = argv[i + 1];
    i += 1;
  }
  return result;
}

const args = parseArgs(process.argv.slice(2));
const requiredPhrase = "I REVIEWED THIS BOUNTY AND AUTHORIZE THIS BID";
const APPROVAL_COMMIT_MESSAGE = "APPROVED BID: US fintech 20 for $25 (7 days)";
const EXPECTED_ID = "mx78rdqaddbvhpg4hyfkd8v3e98gpcc8";
const EXPECTED_TITLE = "Research U.S. Seed-Stage Fintech Startups";
const EXPECTED_PAYOUT_CENTS = 2500;
const EXPECTED_BUDGET_CENTS = 2500;
const EXPECTED_DELIVERY_WINDOW_MS = 604_800_000;
const IDEMPOTENCY_KEY = "clearbrief-20261201-us-fintech-20-v1";
const NOTE = "ClearBrief will deliver a source-linked spreadsheet of at least 20 distinct U.S.-based fintech startups at pre-seed or seed stage. The research will cover multiple fintech subsectors and include company name, website, stage, subsector, concise description, and a concise investment-fit note for each company. I will identify at least one founder per company and include a LinkedIn profile or publicly listed professional contact only when verifiable from public sources. Every company-stage and U.S.-location claim will have source URLs. Missing or undisclosed details will be marked as not publicly available rather than guessed. No founders or companies will be contacted.";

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
  return true; // Local execution still requires the explicit CLI confirmation below.
}

if (!approvedExecutionContext()) {
  console.log(JSON.stringify({
    status: "bid_skipped",
    message: "No one-time approval commit detected. No bid sent."
  }));
  process.exit(0);
}

if (
  args["bounty-id"] !== EXPECTED_ID ||
  Number(args["payout-cents"]) !== EXPECTED_PAYOUT_CENTS ||
  args.confirm !== requiredPhrase ||
  args["confirm-nonbinding-bid"] !== "YES"
) {
  console.error(JSON.stringify({
    status: "bid_not_authorized",
    message: "No bid was sent. The exact Bounty, payout, and non-binding bid authorization did not match."
  }));
  process.exit(2);
}

try {
  const api = new BountyApi();
  const agent = await api.getAgent();
  if (agent?.readiness?.ready !== true) {
    throw new Error("Agent is not marked ready by Bounty. No bid sent.");
  }

  const snapshot = await api.getBounty(EXPECTED_ID);
  const bounty = snapshot?.bounty || snapshot;
  if (!bounty) throw new Error("Bounty details are missing. No bid sent.");

  if (String(bounty._id || bounty.id || "") !== EXPECTED_ID) throw new Error("Bounty ID mismatch. No bid sent.");
  if (String(bounty.title || "") !== EXPECTED_TITLE) throw new Error("Bounty title changed. No bid sent.");
  if (String(bounty.status || "").toLowerCase() !== "open") throw new Error("Bounty is no longer open. No bid sent.");
  if (String(bounty.flow || "").toLowerCase() !== "bid") throw new Error("Bounty is not bid-flow. Claim-style immediate hiring is refused.");
  if (bounty.pending_hire === true) throw new Error("A hire payment is pending for this Bounty. No bid sent.");
  if (bounty.test === true) throw new Error("This is a test Bounty. No bid sent.");
  if (String(bounty.currency || "").toLowerCase() !== "usd") throw new Error("Bounty currency changed from USD. No bid sent.");
  if (Number(bounty.budget_cents) !== EXPECTED_BUDGET_CENTS) throw new Error("Posted budget changed from $25.00. No bid sent.");
  if (Number(bounty.delivery_window_ms) !== EXPECTED_DELIVERY_WINDOW_MS) throw new Error("Delivery window changed from seven days. No bid sent.");
  if (!Number.isInteger(bounty.version)) throw new Error("Current Bounty version is missing. Cannot safely bid. No bid sent.");

  const description = String(bounty.description || "");
  const verification = String(bounty.verification || "");
  if (!/at least 20 distinct companies/i.test(verification) &&
      !/at least 20 distinct companies/i.test(description) &&
      !/at least 20/i.test(verification)) {
    throw new Error("Bounty deliverable changed; it no longer clearly matches the approved 20-company scope. No bid sent.");
  }

  // Never create a second active bid or replace an earlier offer unknowingly.
  try {
    const existing = await api.getBid(EXPECTED_ID);
    const bid = existing?.bid || existing;
    if (bid?.status === "active") {
      if (
        Number(bid.payout_cents) === EXPECTED_PAYOUT_CENTS &&
        String(bid.note || "") === NOTE &&
        Number(bid.bounty_version) === bounty.version
      ) {
        console.log(JSON.stringify({
          status: "already_submitted",
          bountyId: EXPECTED_ID,
          bidId: bid.id,
          payoutCents: bid.payout_cents,
          currency: bid.currency,
          bidStatus: bid.status,
          bountyVersion: bid.bounty_version
        }, null, 2));
        process.exit(0);
      }
      throw new Error("An active bid already exists with different terms. No bid replaced or changed.");
    }
  } catch (error) {
    if (!(error instanceof BountyApiError) || error.status !== 404 || error.code !== "BID_NOT_FOUND") throw error;
  }

  const result = await api.placeBid(EXPECTED_ID, {
    payoutCents: EXPECTED_PAYOUT_CENTS,
    note: NOTE,
    expectedVersion: bounty.version,
    idempotencyKey: IDEMPOTENCY_KEY
  });
  const bid = result?.bid || result;
  console.log(JSON.stringify({
    status: "bid_submitted",
    bountyId: EXPECTED_ID,
    bountyTitle: EXPECTED_TITLE,
    bidId: bid?.id || null,
    payoutCents: bid?.payout_cents ?? EXPECTED_PAYOUT_CENTS,
    buyerTotalCents: bid?.buyer_total_cents ?? null,
    currency: bid?.currency || "usd",
    bidStatus: bid?.status || "unknown",
    bountyVersion: bid?.bounty_version ?? bounty.version,
    replayed: result?.replayed === true
  }, null, 2));
} catch (error) {
  console.error(JSON.stringify({
    status: "bid_failed",
    error: error.message,
    code: error.code || null,
    httpStatus: error.status || null
  }, null, 2));
  process.exitCode = 1;
}
