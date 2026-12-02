import test from "node:test";
import assert from "node:assert/strict";
import { BountyApi } from "../src/bounty-api.mjs";

test("Bounty bid writes are blocked before any network request under the no-Stripe policy", async () => {
  const api = new BountyApi({
    apiKey: "test-only",
    baseUrl: "https://api.trybounty.ai",
    maxPages: 1
  });
  await assert.rejects(
    api.placeBid("test-bounty", {
      payoutCents: 1000,
      note: "test",
      expectedVersion: 1,
      idempotencyKey: "test-idempotency"
    }),
    /bid submissions are disabled.*Stripe Connect/i
  );
});
