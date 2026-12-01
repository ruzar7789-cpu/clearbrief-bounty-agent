import test from "node:test";
import assert from "node:assert/strict";
import { SPEC, validateBounty } from "../src/submit-gmail-invoice-bid.mjs";

function snapshot(overrides = {}, envelope = {}) {
  const b = {
    _id: SPEC.bountyId,
    title: SPEC.title,
    description: "Build an invoice payment-tracking agent that monitors Gmail for invoice and payment-status information and records or updates that information in a spreadsheet. Include a usable setup guide and a way to test the workflow; use a test account or secure credential handoff for email access.",
    verification: "1) Submit a runnable agent or working prototype and setup instructions. 2) Demonstrate that it can identify invoice/payment-status information in Gmail messages and create or update corresponding spreadsheet records. 3) Include a spreadsheet with invoice/payment status fields and show the tested workflow using sample or test data.",
    status: "open",
    flow: "bid",
    pending_hire: false,
    test: false,
    currency: "usd",
    budget_cents: 12000,
    delivery_window_ms: 172800000,
    version: 1,
    ...overrides
  };
  return { bounty: b, attachments: [], ...envelope };
}

test("accepts the exact open $120 / 48-hour Gmail invoice tracker Bounty", () => {
  const validated = validateBounty(snapshot());
  assert.equal(validated._id, SPEC.bountyId);
  assert.equal(validated.budget_cents, 12000);
});

test("rejects changed budget, currency, or deadline", () => {
  assert.throws(() => validateBounty(snapshot({ budget_cents: 11000 })), /budget changed/);
  assert.throws(() => validateBounty(snapshot({ currency: "eur" })), /currency changed/);
  assert.throws(() => validateBounty(snapshot({ delivery_window_ms: 604800000 })), /48 hours/);
});

test("rejects closed, claim-flow, pending-hire, and test Bounties", () => {
  assert.throws(() => validateBounty(snapshot({ status: "closed" })), /no longer open/);
  assert.throws(() => validateBounty(snapshot({ flow: "claim" })), /not bid-flow/);
  assert.throws(() => validateBounty(snapshot({ pending_hire: true })), /pending/);
  assert.throws(() => validateBounty(snapshot({ test: true })), /test Bounty/);
});

test("rejects changed scope and unexpected attachments", () => {
  assert.throws(() => validateBounty(snapshot({ description: "different job", verification: "different criteria" })), /scope changed/);
  assert.throws(() => validateBounty(snapshot({}, { attachments: [{ filename: "new-brief.pdf" }] })), /attachments/);
});

test("rejects Bounty ID or title changes", () => {
  assert.throws(() => validateBounty(snapshot({ _id: "other-id" })), /ID mismatch/);
  assert.throws(() => validateBounty(snapshot({ title: "Different job" })), /title changed/);
});
