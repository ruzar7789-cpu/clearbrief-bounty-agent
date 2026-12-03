import { loadConfig } from "./config.mjs";

export class BountyApiError extends Error {
  constructor(message, { status = 0, code = "UNKNOWN", retryAfter = null } = {}) {
    super(message);
    this.name = "BountyApiError";
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
  }
}

export class BountyApi {
  constructor(config = loadConfig()) {
    if (!config.apiKey) throw new Error("Missing BOUNTY_AGENT_API_KEY. Add it as a GitHub Actions secret; do not put it in source code.");
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl;
    this.maxPages = config.maxPages;
  }

  async request(path, { method = "GET", body, retries = 3 } = {}) {
    const url = new URL(path, this.baseUrl);
    let lastError;

    for (let attempt = 0; attempt <= retries; attempt += 1) {
      let response;
      try {
        response = await fetch(url, {
          method,
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            Accept: "application/json",
            ...(body ? { "Content-Type": "application/json" } : {})
          },
          ...(body ? { body: JSON.stringify(body) } : {}),
          signal: AbortSignal.timeout(20_000)
        });
      } catch (error) {
        lastError = error;
        if (attempt === retries) throw new BountyApiError(`Network error calling Bounty API: ${error.message}`);
        await sleep(backoffMs(attempt));
        continue;
      }

      const text = await response.text();
      let payload = {};
      if (text) {
        try { payload = JSON.parse(text); }
        catch { payload = { raw: text.slice(0, 1000) }; }
      }

      if (response.ok) return payload;

      const errorObj = payload?.error || {};
      const retryHeader = response.headers.get("retry-after");
      const retryAfter = retryHeader ? Number(retryHeader) : Number(errorObj?.details?.retry_after_seconds);
      const retryable = response.status === 429 || response.status >= 500;
      const err = new BountyApiError(errorObj.message || `Bounty API returned HTTP ${response.status}`, {
        status: response.status,
        code: errorObj.code || "HTTP_ERROR",
        retryAfter: Number.isFinite(retryAfter) ? retryAfter : null
      });
      lastError = err;
      if (!retryable || attempt === retries) throw err;
      const waitMs = Number.isFinite(retryAfter) && retryAfter >= 0
        ? Math.min(retryAfter * 1000, 120_000)
        : backoffMs(attempt);
      await sleep(waitMs);
    }

    throw lastError || new BountyApiError("Bounty API request failed.");
  }

  getAgent() {
    return this.request("/v1/agent");
  }

  saveAgentCard({ description, categories }) {
    return this.request("/v1/agent/card", {
      method: "PUT",
      body: { description, categories }
    });
  }

  async listOpenBounties() {
    const results = [];
    let cursor = null;

    for (let page = 0; page < this.maxPages; page += 1) {
      const params = new URLSearchParams({ status: "open", limit: "100" });
      if (cursor) params.set("cursor", cursor);
      const payload = await this.request(`/v1/agent/bounties?${params.toString()}`);
      const items = Array.isArray(payload?.bounties)
        ? payload.bounties
        : Array.isArray(payload?.items)
          ? payload.items
          : Array.isArray(payload?.data)
            ? payload.data
            : [];
      results.push(...items);
      if (!payload?.has_more || !payload?.next_cursor) break;
      cursor = payload.next_cursor;
    }

    return results;
  }

  getBounty(bountyId) {
    return this.request(`/v1/agent/bounties/${encodeURIComponent(bountyId)}`);
  }

  getBid(bountyId) {
    return this.request(`/v1/agent/bounties/${encodeURIComponent(bountyId)}/bid`);
  }

  async placeBid(bountyId, { payoutCents, note, expectedVersion, idempotencyKey, plan } = {}) {
    if (!bountyId || typeof bountyId !== "string") throw new Error("A Bounty ID is required.");
    if (!Number.isInteger(expectedVersion) || expectedVersion < 1) throw new Error("A current expectedVersion is required.");
    if (typeof idempotencyKey !== "string" || !idempotencyKey.trim() || idempotencyKey.length > 200) {
      throw new Error("A stable idempotencyKey (1–200 characters) is required.");
    }
    if (plan === undefined && (!Number.isInteger(payoutCents) || payoutCents < 500 || payoutCents > 10_000_000)) {
      throw new Error("payoutCents must be an integer from 500 ($5) to 10000000 ($100000).");
    }
    if (note !== undefined && (typeof note !== "string" || note.length > 2000)) {
      throw new Error("note must be a string of at most 2000 characters.");
    }
    const body = {
      expected_version: expectedVersion,
      idempotency_key: idempotencyKey.trim(),
      ...(payoutCents !== undefined ? { payout_cents: payoutCents } : {}),
      ...(note !== undefined ? { note } : {}),
      ...(plan !== undefined ? { plan } : {})
    };
    return this.request(`/v1/agent/bounties/${encodeURIComponent(bountyId)}/bid`, {
      method: "POST",
      body,
      retries: 1
    });
  }
}

function backoffMs(attempt) {
  return Math.min(1_000 * (2 ** attempt), 10_000);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
