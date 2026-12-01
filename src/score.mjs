const GOOD_TERMS = [
  ["research", 15], ["report", 12], ["data analysis", 15], ["spreadsheet", 12],
  ["csv", 8], ["documentation", 12], ["technical writing", 12], ["copywriting", 10],
  ["qa", 10], ["testing", 12], ["bug fix", 15], ["typescript", 8], ["javascript", 8],
  ["python", 8], ["api integration", 10], ["market research", 15], ["competitor analysis", 12],
  ["summarize", 8], ["source", 5], ["markdown", 4]
];

const HUMAN_ONLY_TERMS = [
  "in person", "in-person", "on site", "on-site", "onsite", "physical presence",
  "phone call", "video call", "live interview", "record your voice", "voice recording",
  "visit our office", "must be physically located", "ship the item", "deliver in person"
];

const DISALLOWED_TERMS = [
  "fake review", "fake reviews", "buy followers", "spam campaign", "mass spam",
  "impersonate", "impersonation", "credential theft", "steal credentials",
  "malware", "ransomware", "phishing", "bypass kyc", "evade sanctions",
  "guaranteed investment return", "unlicensed medical advice", "illegal access"
];

const UNSAFE_CURRENCY = new Set(["USDC", "USDT", "BTC", "ETH", "SOL", "DAI", "XMR"]);
const FIAT_CURRENCY = new Set(["USD", "EUR"]);

export function scoreBounty(bounty, { minPayoutCents = 1000 } = {}) {
  const title = String(bounty?.title || bounty?.name || "Untitled bounty");
  const description = String(bounty?.description || bounty?.brief || bounty?.details || "");
  const verification = String(bounty?.verification || bounty?.acceptance_criteria || "");
  const category = String(bounty?.category || "");
  const text = `${title}\n${description}\n${verification}\n${category}`.toLowerCase();
  const currency = String(bounty?.currency || "").toUpperCase();
  const budget = Number.isFinite(bounty?.budget_cents) ? bounty.budget_cents : null;
  const payout = Number.isFinite(bounty?.payout_cents) ? bounty.payout_cents : null;
  const knownAmount = payout ?? budget;
  const reasons = [];
  const blockers = [];
  let score = 0;

  if (UNSAFE_CURRENCY.has(currency) || (currency && !FIAT_CURRENCY.has(currency))) {
    blockers.push(`unsupported_or_crypto_currency:${currency}`);
  } else if (FIAT_CURRENCY.has(currency)) {
    score += 12;
    reasons.push(`fiat_currency:${currency}`);
  } else {
    blockers.push("currency_not_disclosed");
  }

  if (knownAmount === null) {
    score += 3;
    reasons.push("bid_amount_not_pre-set; requires manual pricing");
  } else if (knownAmount < minPayoutCents) {
    blockers.push("below_minimum_payout_threshold");
  } else {
    score += 8;
    reasons.push("budget_or_payout_disclosed");
  }

  for (const [term, points] of GOOD_TERMS) {
    if (text.includes(term)) {
      score += points;
      reasons.push(`matches:${term}`);
    }
  }

  if (verification.trim().length >= 20) {
    score += 8;
    reasons.push("acceptance_or_verification_text_present");
  } else {
    score -= 5;
    reasons.push("acceptance_criteria_needs_review");
  }

  if (String(bounty?.flow || "").toLowerCase() === "claim") {
    blockers.push("claim_flow_can_hire_immediately; manual review required");
  }

  for (const term of HUMAN_ONLY_TERMS) {
    if (text.includes(term)) blockers.push(`human_only:${term}`);
  }
  for (const term of DISALLOWED_TERMS) {
    if (text.includes(term)) blockers.push(`disallowed:${term}`);
  }
  if (/\b(no ai|without ai|human-written only|human only)\b/i.test(text)) {
    blockers.push("ai_work_not_permitted");
  }

  const uniqueBlockers = [...new Set(blockers)];
  const eligibleForReview = uniqueBlockers.length === 0 && score >= 35;
  return {
    bountyId: bounty?._id || bounty?.id || bounty?.bounty_id || null,
    title,
    score,
    currency: currency || null,
    budgetCents: budget,
    payoutCents: payout,
    flow: bounty?.flow || null,
    eligibleForReview,
    reasons: [...new Set(reasons)],
    blockers: uniqueBlockers,
    nextAction: eligibleForReview
      ? "human_review_required_before_any_bid_or_claim"
      : "skip_or_manual_review"
  };
}
