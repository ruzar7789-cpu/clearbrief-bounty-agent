import { BountyApi, BountyApiError } from "./bounty-api.mjs";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const APPROVAL_COMMIT_MESSAGE =
  "APPROVED BID: Gmail invoice tracking agent $120 (48 hours)";

export const SPEC = {
  bountyId: "mx78kts0nkr5r6cw6qeer2v9mx8jvk1t",
  title: "Build Gmail Invoice Payment Tracking Agent",
  payoutCents: 12000,
  budgetCents: 12000,
  deliveryWindowMs: 172_800_000,
  idempotencyKey: "clearbrief-20261201-gmail-invoice-tracker-120-v1",
  requiredPhrases: [
    "monitors gmail",
    "invoice and payment-status information",
    "spreadsheet",
    "setup guide",
    "test account",
    "secure credential handoff",
    "runnable agent or working prototype",
    "sample or test data"
  ],
  note:
    "ClearBrief will deliver a runnable Node.js Gmail invoice/payment-tracking agent and a complete setup guide within the 48-hour window after hire and payment clearance. The implementation will use Google's official Gmail API with read-only OAuth access and Google Sheets API for writing/updating spreadsheet rows. It will identify invoice and payment-status details from matching Gmail messages, normalize invoice number, vendor/sender, amount/currency, invoice/due dates, payment state, source message/thread link, and last-updated time, and upsert records without creating duplicates. It will include a least-privilege OAuth flow, encrypted local token storage, no email-sending capability, no full email-body retention, explicit uncertainty handling, a sample spreadsheet, synthetic Gmail fixtures, and a repeatable test/demo mode that requires no credentials or paid services. The buyer must configure their own Google OAuth client and authorize their own test Gmail/Google Sheets account through the documented secure OAuth flow; no passwords or tokens will be requested in chat. Public hosting and paid third-party services are not included."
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
  if (Number(bounty.budget_cents) !== spec.budgetCents) fail("Posted budget changed from $120.");
  if (Number(bounty.delivery_window_ms) !== spec.deliveryWindowMs) fail("Delivery window changed from 48 hours.");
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

export async function submitGmailInvoiceBid() {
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
  submitGmailInvoiceBid().catch((error) => {
    console.error(JSON.stringify({
      status: "bid_failed",
      message: error.message,
      code: error.code || null,
      httpStatus: error.status || null
    }, null, 2));
    process.exitCode = 1;
  });
}
