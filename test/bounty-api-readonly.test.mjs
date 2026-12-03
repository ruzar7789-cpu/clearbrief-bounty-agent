import test from "node:test";
import assert from "node:assert/strict";
import { BountyApi } from "../src/bounty-api.mjs";

test("placeBid sends the documented idempotent POST request", async (t) => {
  const originalFetch = globalThis.fetch;
  let request;
  globalThis.fetch = async (url, options) => {
    request = { url: String(url), options };
    return new Response(JSON.stringify({ bid: { id: "bid-test", status: "active" }, replayed: false }), {
      status: 201,
      headers: { "content-type": "application/json" }
    });
  };
  t.after(() => { globalThis.fetch = originalFetch; });

  const api = new BountyApi({ apiKey: "test-only", baseUrl: "https://api.trybounty.ai", maxPages: 1 });
  const result = await api.placeBid("bounty-test", {
    payoutCents: 2500,
    note: "Evidence-based research deliverable.",
    expectedVersion: 4,
    idempotencyKey: "test-bid-v1"
  });

  assert.equal(result.bid.id, "bid-test");
  assert.equal(request.url, "https://api.trybounty.ai/v1/agent/bounties/bounty-test/bid");
  assert.equal(request.options.method, "POST");
  assert.deepEqual(JSON.parse(request.options.body), {
    expected_version: 4,
    idempotency_key: "test-bid-v1",
    payout_cents: 2500,
    note: "Evidence-based research deliverable."
  });
});

test("placeBid rejects unsafe or incomplete bid arguments before network access", async () => {
  const originalFetch = globalThis.fetch;
  let called = false;
  globalThis.fetch = async () => { called = true; throw new Error("unexpected network call"); };
  try {
    const api = new BountyApi({ apiKey: "test-only", baseUrl: "https://api.trybounty.ai", maxPages: 1 });
    await assert.rejects(api.placeBid("bounty-test", { payoutCents: 100, expectedVersion: 1, idempotencyKey: "x" }), /payoutCents/);
    await assert.rejects(api.placeBid("bounty-test", { payoutCents: 1000, expectedVersion: 1 }), /idempotencyKey/);
    assert.equal(called, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
