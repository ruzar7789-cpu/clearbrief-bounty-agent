import test from "node:test";
import assert from "node:assert/strict";
import { SPEC, validateBounty } from "../src/submit-trybounty-series-a-bid.mjs";

function snapshot(overrides = {}, extra = {}) {
  const scope = [
    "Review public information on TryBounty.ai and build a spreadsheet of 25 investors worldwide with a credible fit for a Series A raise.",
    "Include investment thesis, relevant portfolio companies, check-size range, stages invested, publicly available contact details, and source URLs. Research only; do not contact investors.",
    "Submit one XLSX or CSV spreadsheet with 25 unique investor rows. Mark undisclosed check-size information as Not publicly disclosed."
  ].join(" ");
  return {
    bounty: {
      _id: SPEC.bountyId,
      title: SPEC.title,
      status: "open",
      flow: "bid",
      pending_hire: false,
      test: false,
      currency: "usd",
      budget_cents: 10000000,
      delivery_window_ms: 432000000,
      version: 1,
      description: scope,
      verification: scope,
      ...overrides
    },
    attachments: [],
    ...extra
  };
}

test("accepts the exact $100,000-budget, five-day Series A research Bounty at our $2,500 bid", () => {
  assert.equal(validateBounty(snapshot()).version, 1);
});

test("rejects changed identity, budget, currency, or deadline", () => {
  assert.throws(() => validateBounty(snapshot({ title: "Different task" })), /title changed/);
  assert.throws(() => validateBounty(snapshot({ budget_cents: 9000000 })), /budget changed/);
  assert.throws(() => validateBounty(snapshot({ currency: "eur" })), /currency changed/);
  assert.throws(() => validateBounty(snapshot({ delivery_window_ms: 604800000 })), /Delivery window changed/);
});

test("rejects a closed, claim-flow, pending-hire, or test Bounty", () => {
  assert.throws(() => validateBounty(snapshot({ status: "closed" })), /no longer open/);
  assert.throws(() => validateBounty(snapshot({ flow: "claim" })), /not bid-flow/);
  assert.throws(() => validateBounty(snapshot({ pending_hire: true })), /pending/);
  assert.throws(() => validateBounty(snapshot({ test: true })), /test Bounty/);
});

test("rejects scope changes and new attachments", () => {
  assert.throws(() => validateBounty(snapshot({ description: "Only 5 investors", verification: "Only 5 investors" })), /scope changed/);
  assert.throws(() => validateBounty(snapshot({}, { attachments: [{ filename: "new-brief.pdf" }] })), /attachments/);
});
