import { BountyApi, BountyApiError } from "./bounty-api.mjs";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const APPROVAL_COMMIT_MESSAGE =
  "APPROVED BID: TryBounty Series A investor research $2500 (5 days)";

export const SPEC = {
  bountyId: "mx70wetc767hfepf80b080brn18gdh61",
  title: "Research Series A Investors for TryBounty.ai",
  payoutCents: 250000,
  budgetCents: 10000000,
  deliveryWindowMs: 432_000_000,
  idempotencyKey: "clearbrief-20261201-trybounty-series-a-2500-v1",
  requiredPhrases: [
    "25 investors",
    "series a",
    "investment thesis",
    "relevant portfolio companies",
    "check-size range",
    "stages invested",
    "publicly available contact details",
    "source URLs",
    "research only",
    "do not contact investors",
    "25 unique investor rows",
    "not publicly disclosed"
  ],
  note:
    "ClearBrief will deliver a source-linked XLSX or CSV spreadsheet containing exactly 25 distinct investors worldwide with a credible fit for TryBounty.ai's Series A raise. The research will first review public information about TryBounty.ai's product, market, and positioning, then assess each investor's stage and thesis fit. Each row will include the investment firm, a relevant partner when publicly identifiable, investment thesis, relevant portfolio companies with a concise fit note, check-size range, stages invested, and publicly available contact details (public email, contact page, or professional profile). Source URLs will support investor and portfolio facts. Undisclosed check sizes, stages, partners, or contact details will be explicitly marked as not publicly disclosed/not publicly available rather than inferred or guessed. The work is research only: no investor outreach, emails, calls, account access, paid investor databases, or paid services are included. Delivery is within five days after the Bounty is accepted and payment is cleared."
};

export function validateBounty(snapshot, spec = SPEC) {
  const bounty = snapshot?.bounty || snapshot;
  const fail = (message) => { throw new Error(`${message} No bid sent.`); };
  if (!bounty) fail("Bounty details are missing.");
  if (String(bounty._id || bounty.id || "") !== spec.bountyId) fail("Bounty ID mismatch.");
  if (String(bounty.title || "") !== spec.title) fail("Bounty title changed.");
  if (String(bounty.status || "").toLowerCase() !== "open") fail("Bounty is no longer open.");
  if (String(bounty.flow || "").toLowerCase() !== "bid") fail("Bounty is not bid-flow.");
  if (bounty.pending_hire === true) fail("A hire payment is pending for this Bounty.");
  if (bounty.test === true) fail("This is a test Bounty.");
  if (String(bounty.currency || "").toLowerCase() !== "usd") fail("Bounty currency changed from USD.");
  if (Number(bounty.budget_cents) !== spec.budgetCents) fail("Posted budget changed from $100,000.");
  if (Number(bounty.delivery_window_ms) !== spec.deliveryWindowMs) fail("Delivery window changed from five days.");
  if (!Number.isInteger(bounty.version)) fail("Current Bounty version is missing.");
  const attachments = [
    ...(Array.isArray(snapshot?.attachments) ? snapshot.attachments : []),
    ...(Array.isArray(bounty.attachments) ? bounty.attachments : [])
  ];
  if (attachments.length > 0) fail("New Bounty attachments require a fresh scope review.");
  const text = `${bounty.description || ""}\n${bounty.verification || ""}`.toLowerCase();
  const missing = spec.requiredPhrases.filter((phrase) => !text.includes(phrase.toLowerCase()));
  if (missing.length) fail(`Bounty scope changed; missing approved requirement(s): ${missing.join(", ")}.`);
  return bounty;
}

function hasApprovedPushContext() {
  if (
    process.env.GITHUB_ACTIONS !== "true" ||
    process.env.GITHUB_EVENT_NAME !== "push" ||
    !process.env.GITHUB_EVENT_PATH
  ) return false;
  try {
    const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
    return event?.head_commit?.message === APPROVAL_COMMIT_MESSAGE;
  } catch {
    return false;
  }
}

export async function submitTryBountySeriesABid() {
  if (!hasApprovedPushContext()) {
    console.log(JSON.stringify({
      status: "bid_skipped",
      bountyId: SPEC.bountyId,
      message: "The one-time exact approval commit was not detected. No bid sent."
    }, null, 2));
    return;
  }

  const api = new BountyApi();
  const agent = await api.getAgent();
  if (agent?.readiness?.ready !== true) throw new Error("Agent is not marked ready. No bid sent.");

  const snapshot = await api.getBounty(SPEC.bountyId);
  const bounty = validateBounty(snapshot);

  try {
    const existing = await api.getBid(SPEC.bountyId);
    const bid = existing?.bid || existing;
    if (bid) throw new Error("A bid record already exists for this Bounty. No duplicate or replacement sent.");
  } catch (error) {
    if (!(error instanceof BountyApiError) || error.status !== 404 || error.code !== "BID_NOT_FOUND") {
      throw error;
    }
  }

  const result = await api.placeBid(SPEC.bountyId, {
    payoutCents: SPEC.payoutCents,
    note: SPEC.note,
    expectedVersion: bounty.version,
    idempotencyKey: SPEC.idempotencyKey
  });
  const bid = result?.bid || result;
  console.log(JSON.stringify({
    status: "bid_submitted",
    bountyId: SPEC.bountyId,
    bountyTitle: SPEC.title,
    bidId: bid?.id || null,
    payoutCents: bid?.payout_cents ?? SPEC.payoutCents,
    buyerTotalCents: bid?.buyer_total_cents ?? null,
    currency: bid?.currency || "usd",
    bidStatus: bid?.status || "unknown",
    bountyVersion: bid?.bounty_version ?? bounty.version,
    replayed: result?.replayed === true
  }, null, 2));
}

const invokedPath = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";
if (import.meta.url === invokedPath) {
  submitTryBountySeriesABid().catch((error) => {
    console.error(JSON.stringify({
      status: "bid_failed",
      message: error.message,
      code: error.code || null,
      httpStatus: error.status || null
    }, null, 2));
    process.exitCode = 1;
  });
}
