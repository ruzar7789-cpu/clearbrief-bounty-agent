import { BountyApi } from "./bounty-api.mjs";

function parseArgs(argv) {
  const result = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith("--")) continue;
    const key = arg.slice(2);
    result[key] = argv[i + 1];
    i += 1;
  }
  return result;
}

const args = parseArgs(process.argv.slice(2));
const requiredPhrase = "I REVIEWED THIS BOUNTY AND AUTHORIZE THIS BID";

if (!args["bounty-id"] || !args["payout-cents"] || args.confirm !== requiredPhrase || args["accept-hire"] !== "YES") {
  console.error([
    "No bid was sent.",
    "A bid may be accepted and paid by the buyer, which hires the Agent and creates a work commitment.",
    "Before running again, personally review the exact bounty and explicitly authorize the possibility of hire.",
    "Usage:",
    "npm run bid -- --bounty-id ID --payout-cents 2500 --confirm \"I REVIEWED THIS BOUNTY AND AUTHORIZE THIS BID\" --accept-hire YES"
  ].join("\n"));
  process.exit(2);
}

const payoutCents = Number.parseInt(args["payout-cents"], 10);
if (!Number.isInteger(payoutCents) || payoutCents < 500 || payoutCents > 10_000_000) {
  console.error("payout-cents must be an integer from 500 ($5) to 10000000 ($100,000).");
  process.exit(2);
}

try {
  const api = new BountyApi();
  const snapshot = await api.getBounty(args["bounty-id"]);
  const bounty = snapshot?.bounty || snapshot;
  if (!bounty || String(bounty.status || "").toLowerCase() !== "open") {
    throw new Error("Bounty is not currently open. No bid sent.");
  }
  if (String(bounty.flow || "").toLowerCase() !== "bid") {
    throw new Error("This is not a bid-flow Bounty. Claim-flow items can hire immediately, so this helper refuses them.");
  }
  const currency = String(bounty.currency || "").toUpperCase();
  if (!["USD", "EUR"].includes(currency)) {
    throw new Error(`Unsupported currency ${currency || "not specified"}; this helper only accepts USD/EUR. No bid sent.`);
  }

  const note = "ClearBrief can deliver a source-linked, structured result with explicit assumptions, evidence links and acceptance-criteria checks. I will not invent missing information.";
  const idempotencyKey = `clearbrief-manual-bid-${args["bounty-id"]}-${payoutCents}`;
  const result = await api.placeBid(args["bounty-id"], { payoutCents, note, idempotencyKey });
  console.log(JSON.stringify({ status: "bid_submitted", bountyId: args["bounty-id"], payoutCents, currency, result }, null, 2));
} catch (error) {
  console.error(JSON.stringify({ status: "bid_failed", error: error.message, code: error.code || null }, null, 2));
  process.exitCode = 1;
}
