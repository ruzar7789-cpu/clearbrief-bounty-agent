import { BountyApi, BountyApiError } from "./bounty-api.mjs";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const APPROVAL_COMMIT_MESSAGE = "APPROVED BID: Nepal ecommerce research $45 (5 days)";

export const SPEC = {
  bountyId: "mx7ctr3ev01yjxyyznhmcey2jd8hahek",
  title: "Research 100 Nepal Ecommerce Brands and Revenue Estimates",
  payoutCents: 4500,
  budgetCents: 4500,
  deliveryWindowMs: 432_000_000,
  idempotencyKey: "clearbrief-20261203-nepal-ecommerce-research-45-v1",
  note:
    "ClearBrief will deliver a source-linked spreadsheet or CSV with at least 100 distinct Nepal-based ecommerce brands whose estimated annual revenue is within USD 1 million–25 million. Each row will include the company/brand name, official website, ecommerce category, estimated annual revenue, the revenue year or period where available, and source URLs supporting the company details and revenue estimate. Figures will be clearly labeled as estimates, with a concise methodology and evidence/confidence note. We will prioritize public company reports, official websites, reputable business publications and other public sources. Brands will be excluded where the available evidence cannot reasonably support Nepal presence, ecommerce activity, or the requested revenue range; unknown figures will not be invented. Research only: no outreach, account access, paid databases, paid tools or paid services. Delivery is within five days after Bounty acceptance and buyer payment clearance."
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
  if (Number(bounty.budget_cents) !== spec.budgetCents) fail("Posted budget changed.");
  if (Number(bounty.delivery_window_ms) !== spec.deliveryWindowMs) fail("Delivery window changed.");
  if (!Number.isInteger(bounty.version)) fail("Current Bounty version is missing.");
  const attachments = [
    ...(Array.isArray(snapshot?.attachments) ? snapshot.attachments : []),
    ...(Array.isArray(bounty.attachments) ? bounty.attachments : [])
  ];
  if (attachments.length > 0) fail("New Bounty attachments require a fresh scope review.");
  const text = `${bounty.description || ""}\n${bounty.verification || ""}`.toLowerCase();
  const checks = [
    [/nepal[- ]based ecommerce brands/, "Nepal-based ecommerce brands"],
    [/at least 100 distinct company records/, "at least 100 distinct company records"],
    [/estimated annual revenue/, "estimated annual revenue"],
    [/between \$1 million and \$25 million/, "the USD 1M–25M revenue range"],
    [/at least one source url/, "at least one source URL per record"],
    [/spreadsheet or csv/, "spreadsheet or CSV delivery"]
  ];
  const missing = checks.filter(([pattern]) => !pattern.test(text)).map(([, label]) => label);
  if (missing.length) fail(`Bounty scope changed; missing requirement(s): ${missing.join(", ")}.`);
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

export async function submitNepalEcommerceBid() {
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
  submitNepalEcommerceBid().catch((error) => {
    console.error(JSON.stringify({
      status: "bid_failed",
      message: error.message,
      code: error.code || null,
      httpStatus: error.status || null
    }, null, 2));
    process.exitCode = 1;
  });
}
