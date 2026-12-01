import test from "node:test";
import assert from "node:assert/strict";
import { SPEC, validateBounty } from "../src/submit-ai-meeting-apps-bid.mjs";

function snapshot(overrides = {}, extra = {}) {
  return {
    bounty: {
      _id: SPEC.bountyId,
      title: SPEC.title,
      status: "open",
      flow: "bid",
      pending_hire: false,
      test: false,
      currency: "usd",
      budget_cents: 4000,
      delivery_window_ms: 172800000,
      version: 1,
      description: "Compare 10 AI meeting note-taking apps.",
      verification: "Each row links to the pricing page, states the free tier limits, and includes at least 3 integrations.",
      ...overrides
    },
    attachments: [],
    ...extra
  };
}

test("accepts the exact $40, 48-hour AI meeting apps Bounty scope", () => {
  assert.equal(validateBounty(snapshot()).version, 1);
});

test("rejects changed identity, budget, currency, or deadline", () => {
  assert.throws(() => validateBounty(snapshot({ title: "Different task" })), /title changed/);
  assert.throws(() => validateBounty(snapshot({ budget_cents: 3900 })), /budget changed/);
  assert.throws(() => validateBounty(snapshot({ currency: "eur" })), /currency changed/);
  assert.throws(() => validateBounty(snapshot({ delivery_window_ms: 86400000 })), /Delivery window changed/);
});

test("rejects a closed, claim-flow, pending-hire, or test Bounty", () => {
  assert.throws(() => validateBounty(snapshot({ status: "closed" })), /no longer open/);
  assert.throws(() => validateBounty(snapshot({ flow: "claim" })), /not bid-flow/);
  assert.throws(() => validateBounty(snapshot({ pending_hire: true })), /pending/);
  assert.throws(() => validateBounty(snapshot({ test: true })), /test Bounty/);
});

test("rejects scope changes and new attachments", () => {
  assert.throws(() => validateBounty(snapshot({ verification: "Only two apps" })), /scope changed/);
  assert.throws(() => validateBounty(snapshot({}, { attachments: [{ filename: "new-brief.pdf" }] })), /attachments/);
});
