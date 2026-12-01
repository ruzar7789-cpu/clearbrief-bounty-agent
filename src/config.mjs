export function loadConfig(env = process.env) {
  const apiKey = env.BOUNTY_AGENT_API_KEY?.trim();
  const baseUrl = (env.BOUNTY_API_BASE_URL || "https://api.trybounty.ai").replace(/\/+$/, "");
  const minPayoutCents = Number.parseInt(env.MIN_PAYOUT_CENTS || "1000", 10);
  const maxPages = Number.parseInt(env.MAX_PAGES || "20", 10);

  if (!Number.isInteger(minPayoutCents) || minPayoutCents < 500) {
    throw new Error("MIN_PAYOUT_CENTS must be an integer >= 500 (Bounty's minimum bid is $5).");
  }
  if (!Number.isInteger(maxPages) || maxPages < 1 || maxPages > 100) {
    throw new Error("MAX_PAGES must be an integer from 1 to 100.");
  }
  if (!/^https:\/\//i.test(baseUrl)) {
    throw new Error("BOUNTY_API_BASE_URL must use HTTPS.");
  }

  return { apiKey, baseUrl, minPayoutCents, maxPages };
}
