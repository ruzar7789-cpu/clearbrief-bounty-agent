import test from "node:test";
import assert from "node:assert/strict";
import { SPEC, APPROVAL_COMMIT_MESSAGE, validateBounty } from "../src/submit-singapore-ecommerce-bid.mjs";

function snapshot(overrides = {}, extra = {}) {
  const scope = [
    "Research 100 ecommerce brands based in Singapore with estimated annual revenue between USD 1M and USD 25M.",
    "Include company name, official website, category, estimated annual revenue, revenue year/period, and source URLs.",
    "Provide evidence supporting Singapore presence and label all revenue estimates."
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

test("Singapore research scope validates at the exact $45 / five-day terms", () => {
  assert.equal(validateBounty(snapshot()).version, 1);
  assert.equal(SPEC.payoutCents, 4500);
  assert.match(APPROVAL_COMMIT_MESSAGE, /^APPROVED BID:/);
});

test("rejects changed identity, status, flow, payout terms, or attachments", () => {
  assert.throws(() => validateBounty(snapshot({ title: "Different task" })), /title changed/);
  assert.throws(() => validateBounty(snapshot({ status: "closed" })), /no longer open/);
  assert.throws(() => validateBounty(snapshot({ flow: "claim" })), /not bid-flow/);
  assert.throws(() => validateBounty(snapshot({ budget_cents: 5000 })), /budget changed/);
  assert.throws(() => validateBounty(snapshot({ currency: "eur" })), /currency changed/);
  assert.throws(() => validateBounty(snapshot({ delivery_window_ms: 604800000 })), /Delivery window changed/);
  assert.throws(() => validateBounty(snapshot({ pending_hire: true })), /pending/);
  assert.throws(() => validateBounty(snapshot({ test: true })), /test Bounty/);
  assert.throws(() => validateBounty(snapshot({}, { attachments: [{ filename: "new.pdf" }] })), /attachments/);
});

test("rejects a scope change that no longer matches the approved task", () => {
  assert.throws(() => validateBounty(snapshot({
    description: "Research Singapore restaurants",
    verification: "List 20 restaurants"
  })), /scope changed/);
});
