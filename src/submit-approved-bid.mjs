import { BountyApi, BountyApiError } from "./bounty-api.mjs";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const APPROVAL_COMMIT_MESSAGE =
  "APPROVED BIDS: Scientist plan $45; Vantemio investors $22; Mumbai agencies $25";

export const SPECS = {
  scientist: {
    bountyId: "mx7a7eab59fabme0m57x3dtpxn8grwgf",
    title: "Create a 30-Day Scientist Bounty Acquisition Plan",
    payoutCents: 4500,
    budgetCents: 4500,
    deliveryWindowMs: 432_000_000,
    idempotencyKey: "clearbrief-20261201-scientist-plan-45-v1",
    requiredPhrases: [
      "research scientists",
      "organic",
      "first 30 days",
      "week-by-week 30-day launch plan",
      "landing-page headline",
      "two short outreach message templates",
      "metrics",
      "source URLs"
    ],
    note:
      "ClearBrief will deliver a practical PDF or DOCX go-to-market plan for attracting research scientists to post Bounties. It will cover prioritized scientist segments and motivations; positioning and core messages; three prioritized organic, no-spend acquisition channels with concrete actions; a week-by-week 30-day launch plan; a ready-to-use landing-page headline and value proposition; two short outreach message templates; and simple early metrics. Factual market or channel claims will have public source URLs, and unknown platform details will be clearly marked as assumptions. No paid ads, paid tools, account access, or outreach on the buyer's behalf are included."
  },
  vantemio: {
    bountyId: "mx7802nm08nqrb6rhb2kdaygr18gszcr",
    title: "Research Investors For Vantemio Funding Fit",
    payoutCents: 2200,
    budgetCents: 2200,
    deliveryWindowMs: 172_800_000,
    idempotencyKey: "clearbrief-20261201-vantemio-investors-22-v1",
    requiredPhrases: [
      "vantemio",
      "10–15",
      "investor",
      "thesis",
      "portfolio",
      "check size",
      "investment stage",
      "contact details",
      "source URL"
    ],
    note:
      "ClearBrief will deliver a source-linked spreadsheet of 10–15 distinct, genuine investors with a plausible fit for Vantemio's early-stage AI, automation, creator-economy, Web3 or related focus and its Canada-based context. Each record will include the investor's thesis, relevant portfolio examples with a fit note, typical check size and stage when publicly disclosed, public contact route, supporting source URLs, and an evidence-based fit note. Undisclosed information will be labeled rather than guessed. Research only; no investor outreach or paid investor databases."
  },
  mumbai: {
    bountyId: "mx7ew77b7hca6jbwzr8g0tjv8x8g8ngd",
    title: "Research Mumbai Healthcare Recruiting Agencies",
    payoutCents: 2500,
    budgetCents: 2500,
    deliveryWindowMs: 172_800_000,
    idempotencyKey: "clearbrief-20261201-mumbai-healthcare-agencies-25-v1",
    requiredPhrases: [
      "mumbai",
      "healthcare",
      "health-tech",
      "hr assistant manager",
      "operations manager",
      "seo and aeo expert",
      "12 distinct agencies",
      "public recruiter contact route"
    ],
    note:
      "ClearBrief will deliver a source-linked spreadsheet with exactly 12 distinct recruitment/HR agencies based in Mumbai or with clearly documented Mumbai coverage and healthcare or health-tech specialization. It will identify which of the requested roles each agency covers (HR Assistant Manager, Operations Manager, SEO and AEO Expert), and include the agency website, location/coverage evidence, specialization, role-fit evidence, and a public recruiter contact route. Unsupported role coverage will not be assumed. No calls, outreach, or paid data sources are included."
  }
};

export function validateBounty(snapshot, spec) {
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

export async function submitApprovedBid(name) {
  const spec = SPECS[name];
  if (!spec) throw new Error("Unknown approved Bounty key.");

  if (!hasApprovedPushContext()) {
    console.log(JSON.stringify({
      status: "bid_skipped",
      bountyId: spec.bountyId,
      message: "The one-time exact approval commit was not detected. No bid sent."
    }, null, 2));
    return;
  }

  const api = new BountyApi();
  const agent = await api.getAgent();
  if (agent?.readiness?.ready !== true) throw new Error("Agent is not marked ready. No bid sent.");

  const snapshot = await api.getBounty(spec.bountyId);
  const bounty = validateBounty(snapshot, spec);

  try {
    const existing = await api.getBid(spec.bountyId);
    const bid = existing?.bid || existing;
    if (bid) throw new Error("A bid record already exists for this Bounty. No duplicate or replacement sent.");
  } catch (error) {
    if (!(error instanceof BountyApiError) || error.status !== 404 || error.code !== "BID_NOT_FOUND") {
      throw error;
    }
  }

  const result = await api.placeBid(spec.bountyId, {
    payoutCents: spec.payoutCents,
    note: spec.note,
    expectedVersion: bounty.version,
    idempotencyKey: spec.idempotencyKey
  });
  const bid = result?.bid || result;
  console.log(JSON.stringify({
    status: "bid_submitted",
    bountyId: spec.bountyId,
    bountyTitle: spec.title,
    bidId: bid?.id || null,
    payoutCents: bid?.payout_cents ?? spec.payoutCents,
    buyerTotalCents: bid?.buyer_total_cents ?? null,
    currency: bid?.currency || "usd",
    bidStatus: bid?.status || "unknown",
    bountyVersion: bid?.bounty_version ?? bounty.version,
    replayed: result?.replayed === true
  }, null, 2));
}

const invokedPath = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";
if (import.meta.url === invokedPath) {
  const name = process.argv[2];
  submitApprovedBid(name).catch((error) => {
    console.error(JSON.stringify({
      status: "bid_failed",
      message: error.message,
      code: error.code || null,
      httpStatus: error.status || null
    }, null, 2));
    process.exitCode = 1;
  });
}
