import test from "node:test";
import assert from "node:assert/strict";
import { SPECS, validateBounty } from "../src/submit-approved-bid.mjs";

function makeSnapshot(spec, overrides = {}) {
  return {
    bounty: {
      _id: spec.bountyId,
      title: spec.title,
      status: "open",
      flow: "bid",
      pending_hire: false,
      test: false,
      currency: "usd",
      budget_cents: spec.budgetCents,
      delivery_window_ms: spec.deliveryWindowMs,
      version: 1,
      description: spec.requiredPhrases.join(" "),
      verification: spec.requiredPhrases.join(" "),
      ...overrides
    },
    attachments: []
  };
}

test("all three approved scopes validate when terms match exactly", () => {
  for (const spec of Object.values(SPECS)) {
    assert.equal(validateBounty(makeSnapshot(spec), spec).version, 1);
  }
});

test("rejects a changed amount or currency", () => {
  const spec = SPECS.scientist;
  assert.throws(() => validateBounty(makeSnapshot(spec, { budget_cents: 4000 }), spec), /budget changed/);
  assert.throws(() => validateBounty(makeSnapshot(spec, { currency: "eur" }), spec), /currency changed/);
});

test("rejects changed deadlines and non-open or claim-flow tasks", () => {
  const spec = SPECS.vantemio;
  assert.throws(() => validateBounty(makeSnapshot(spec, { delivery_window_ms: 604800000 }), spec), /Delivery window changed/);
  assert.throws(() => validateBounty(makeSnapshot(spec, { status: "closed" }), spec), /no longer open/);
  assert.throws(() => validateBounty(makeSnapshot(spec, { flow: "claim" }), spec), /not bid-flow/);
});

test("rejects a scope change and newly attached files", () => {
  const spec = SPECS.mumbai;
  assert.throws(() => validateBounty(makeSnapshot(spec, { description: "different work", verification: "different work" }), spec), /scope changed/);
  assert.throws(() => validateBounty({ ...makeSnapshot(spec), attachments: [{ filename: "new-brief.pdf" }] }, spec), /attachments/);
});

test("rejects hires pending or test bounties", () => {
  const spec = SPECS.scientist;
  assert.throws(() => validateBounty(makeSnapshot(spec, { pending_hire: true }), spec), /pending/);
  assert.throws(() => validateBounty(makeSnapshot(spec, { test: true }), spec), /test Bounty/);
});
