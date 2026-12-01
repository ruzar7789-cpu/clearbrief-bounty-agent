import test from "node:test";
import assert from "node:assert/strict";
import { scoreBounty } from "../src/score.mjs";
import { loadConfig } from "../src/config.mjs";

test("scores a scoped EUR research report for manual review", () => {
  const result = scoreBounty({
    _id: "bounty-1",
    title: "Research report: competitor pricing",
    description: "Prepare a source-linked market research report and spreadsheet comparison.",
    verification: "Deliver a markdown report with citations and a spreadsheet of sources.",
    currency: "EUR",
    budget_cents: 50000,
    flow: "bid"
  });
  assert.equal(result.eligibleForReview, true);
  assert.equal(result.bountyId, "bounty-1");
  assert.equal(result.nextAction, "human_review_required_before_any_bid_or_claim");
});

test("rejects tasks requiring a physical human presence", () => {
  const result = scoreBounty({
    title: "On-site interview and report",
    description: "Visit our office and conduct a live interview.",
    verification: "Submit an interview recording and report.",
    currency: "USD",
    budget_cents: 20000,
    flow: "bid"
  });
  assert.equal(result.eligibleForReview, false);
  assert.ok(result.blockers.some(item => item.startsWith("human_only:")));
});

test("rejects crypto payouts", () => {
  const result = scoreBounty({
    title: "Write a research report",
    description: "Source-linked report and data analysis.",
    verification: "Submit the report with source links and table.",
    currency: "USDC",
    budget_cents: 10000,
    flow: "bid"
  });
  assert.equal(result.eligibleForReview, false);
});

test("never marks a claim-flow bounty as eligible", () => {
  const result = scoreBounty({
    title: "CSV bug fix and QA testing",
    description: "Fix CSV export and document test cases.",
    verification: "Pass included tests and provide a changelog.",
    currency: "USD",
    budget_cents: 30000,
    flow: "claim"
  });
  assert.equal(result.eligibleForReview, false);
  assert.ok(result.blockers.some(item => item.includes("claim_flow")));
});

test("rejects malformed configuration", () => {
  assert.throws(() => loadConfig({ MIN_PAYOUT_CENTS: "100" }), />= 500/);
  assert.throws(() => loadConfig({ BOUNTY_API_BASE_URL: "http://example.com" }), /HTTPS/);
});
