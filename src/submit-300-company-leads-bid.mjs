import { BountyApi, BountyApiError } from "./bounty-api.mjs";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const APPROVAL = "APPROVED BID: 300 Company Website Leads $180 (7 days)";
const ID = "mx75t9qmtd1nxxbjtpq0hawn398hb4gh";
const TITLE = "Build a Verified 300-Company Website Lead Spreadsheet";
const PAYOUT = 18000;
const BUDGET = 18000;
const WINDOW = 604_800_000;
const NOTE = "ClearBrief will deliver one spreadsheet with exactly 300 unique companies: 100 video production agencies, 100 solar companies, and 100 UGC companies. Companies will be sourced only from the UK, US, Canada, and other English-speaking countries outside Africa. Each record will include company name, category, country, website URL, a publicly listed business email suitable for business enquiries (or be excluded if no suitable public email can be verified), and a concise, specific website-improvement opportunity supported by a source URL or clearly documented public evidence. We will deduplicate companies, verify category and country, avoid guessed email addresses, and include a methodology/source column. Delivery within seven days after buyer acceptance and cleared payment.";
const IDEMPOTENCY = "clearbrief-20261201-300-company-leads-180-v1";

function approved() {
  if (process.env.GITHUB_ACTIONS !== "true" || process.env.GITHUB_EVENT_NAME !== "push" || !process.env.GITHUB_EVENT_PATH) return false;
  try {
    const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"));
    return event?.head_commit?.message === APPROVAL;
  } catch { return false; }
}

async function main() {
  if (!approved()) {
    console.log(JSON.stringify({ status: "bid_skipped", bountyId: ID, message: "Exact one-time approval commit not detected; no bid sent." }));
    return;
  }
  const api = new BountyApi();
  const agent = await api.getAgent();
  if (agent?.readiness?.ready !== true) throw new Error("Agent is not marked ready. No bid sent.");

  const snapshot = await api.getBounty(ID);
  const bounty = snapshot?.bounty || snapshot;
  const fail = (message) => { throw new Error(message + " No bid sent."); };
  if (String(bounty?._id || bounty?.id || "") !== ID || String(bounty?.title || "") !== TITLE) fail("Bounty identity changed.");
  if (String(bounty?.status || "").toLowerCase() !== "open" || String(bounty?.flow || "").toLowerCase() !== "bid") fail("Bounty is not open bid-flow.");
  if (bounty?.pending_hire === true || bounty?.test === true) fail("Bounty is pending hire or marked as a test.");
  if (String(bounty?.currency || "").toLowerCase() !== "usd" || Number(bounty?.budget_cents) !== BUDGET || Number(bounty?.delivery_window_ms) !== WINDOW) fail("Budget, currency, or delivery window changed.");
  if (!Number.isInteger(bounty?.version)) fail("Bounty version missing.");
  const description = String(bounty?.description || "").toLowerCase();
  const verification = String(bounty?.verification || "").toLowerCase();
  const combined = description + " " + verification;
  for (const phrase of ["300", "100 video production agencies", "100 solar companies", "100 ugc companies", "business email", "website-improvement opportunity"]) {
    if (!combined.includes(phrase)) fail("Approved scope changed: " + phrase);
  }
  if (!combined.includes("english-speaking") || !combined.includes("outside africa")) fail("Geographic scope changed.");
  const attachments = [...(Array.isArray(snapshot?.attachments) ? snapshot.attachments : []), ...(Array.isArray(bounty?.attachments) ? bounty.attachments : [])];
  if (attachments.length) fail("New attachments require scope review.");

  try {
    const existing = await api.getBid(ID);
    const bid = existing?.bid || existing;
    if (bid?.status === "active") {
      console.log(JSON.stringify({ status: "already_submitted", bountyId: ID, bidId: bid.id || null, payoutCents: bid.payout_cents ?? null, bidStatus: bid.status }));
      return;
    }
    fail("An existing bid record was found; no duplicate sent.");
  } catch (error) {
    if (!(error instanceof BountyApiError) || error.status !== 404 || error.code !== "BID_NOT_FOUND") throw error;
  }

  const result = await api.placeBid(ID, { payoutCents: PAYOUT, note: NOTE, expectedVersion: bounty.version, idempotencyKey: IDEMPOTENCY });
  const bid = result?.bid || result;
  console.log(JSON.stringify({
    status: "bid_submitted", bountyId: ID, bountyTitle: TITLE,
    bidId: bid?.id || null, payoutCents: bid?.payout_cents ?? PAYOUT,
    buyerTotalCents: bid?.buyer_total_cents ?? null, currency: bid?.currency || "usd",
    bidStatus: bid?.status || "unknown", bountyVersion: bid?.bounty_version ?? bounty.version
  }, null, 2));
}

const invoked = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";
if (import.meta.url === invoked) main().catch((error) => {
  console.error(JSON.stringify({ status: "bid_failed", error: error.message, code: error.code || null, httpStatus: error.status || null }, null, 2));
  process.exitCode = 1;
});
