import test from "node:test";
import assert from "node:assert/strict";
import { SPEC, APPROVAL_COMMIT_MESSAGE, validateBounty } from "../src/submit-nepal-ecommerce-bid.mjs";

function snapshot(overrides = {}, extra = {}) {
  const scope = [
    "Research 100 Nepal-based ecommerce brands with estimated annual revenue between $1 million and $25 million.",
    "For each brand provide company name, website, ecommerce category, estimated annual revenue, and source links.",
    "Verification requires at least 100 distinct company records, every record with at least one source URL, and delivery as a spreadsheet or CSV file."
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
      budget_cents: SPEC.budgetCents,
      delivery_window_ms: SPEC.deliveryWindowMs,
      version: 1,
      description: scope,
      verification: scope,
      ...overrides
    },
    attachments: [],
    ...extra
  };
}

test("Nepal ecommerce research scope validates at the exact $45 / five-day terms", () => {
  assert.equal(validateBounty(snapshot()).version, 1);
  assert.equal(SPEC.payoutCents, 4500);
  assert.match(APPROVAL_COMMIT_MESSAGE, /^APPROVED BID:/);
});

test("rejects changed identity, status, flow, budget, currency, deadline, or pending hire", () => {
  assert.throws(() => validateBounty(snapshot({ title: "Different task" })), /title changed/);
  assert.throws(() => validateBounty(snapshot({ status: "closed" })), /no longer open/);
  assert.throws(() => validateBounty(snapshot({ flow: "claim" })), /not bid-flow/);
  assert.throws(() => validateBounty(snapshot({ budget_cents: 5000 })), /budget changed/);
  assert.throws(() => validateBounty(snapshot({ currency: "eur" })), /currency changed/);
  assert.throws(() => validateBounty(snapshot({ delivery_window_ms: 604800000 })), /Delivery window changed/);
  assert.throws(() => validateBounty(snapshot({ pending_hire: true })), /pending/);
  assert.throws(() => validateBounty(snapshot({ test: true })), /test Bounty/);
});

test("rejects new attachments and changed deliverable requirements", () => {
  assert.throws(() => validateBounty(snapshot({}, { attachments: [{ filename: "new.pdf" }] })), /attachments/);
  assert.throws(() => validateBounty(snapshot({
    description: "Research Nepal restaurants",
    verification: "List 20 restaurants in a PDF"
  })), /scope changed/);
});
