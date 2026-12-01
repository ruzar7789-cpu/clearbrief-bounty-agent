import { BountyApi, BountyApiError } from "./bounty-api.mjs";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const APPROVAL = "APPROVED BID: Growbook QA $25 (48 hours)";
const id = "mx71fxpspjcppv4xh7v5sn8cjn8gwk1w";
const title = "Test Growbook Web App Flows and Security Safely";
const note = "ClearBrief will deliver a concise, prioritized QA report for the publicly accessible Growbook.org/start flows within 48 hours after hire and payment clearance. Testing will be exploratory and non-destructive, limited to public-facing flows and synthetic/test inputs; no real user data will be accessed, modified, or exposed, and no destructive, intrusive, load, or credential attacks will be performed. The report will document the browser/device used, at least five distinct observations where available, reproduction steps, page URLs, expected versus actual behavior, severity/impact, and supporting evidence such as screenshots. It will separately cover functionality, usability, and safe security checks, and explicitly mark inaccessible or untested areas. Findings will be factual and reproducible; no issue will be invented if testing does not substantiate it. Deliverable: Markdown report, with PDF export if practical.";
function approved() {
  if (process.env.GITHUB_ACTIONS !== "true" || process.env.GITHUB_EVENT_NAME !== "push" || !process.env.GITHUB_EVENT_PATH) return false;
  try { return JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"))?.head_commit?.message === APPROVAL; } catch { return false; }
}
async function main() {
  if (!approved()) { console.log(JSON.stringify({status:"bid_skipped",bountyId:id,message:"Exact one-time approval commit not detected; no bid sent."})); return; }
  const api = new BountyApi();
  const agent = await api.getAgent();
  if (agent?.readiness?.ready !== true) throw new Error("Agent is not ready.");
  const snapshot = await api.getBounty(id);
  const b = snapshot?.bounty || snapshot;
  const fail = (m) => { throw new Error(m + " No bid sent."); };
  if (String(b?._id || b?.id || "") !== id || b?.title !== title) fail("Bounty identity changed.");
  if (b?.status !== "open" || b?.flow !== "bid" || b?.pending_hire === true || b?.test === true) fail("Bounty is not safely bid-eligible.");
  if (String(b?.currency).toLowerCase() !== "usd" || Number(b?.budget_cents) !== 2500 || Number(b?.delivery_window_ms) !== 172800000) fail("Budget, currency, or deadline changed.");
  if (!Number.isInteger(b?.version)) fail("Bounty version missing.");
  const attachments = [...(Array.isArray(snapshot?.attachments)?snapshot.attachments:[]), ...(Array.isArray(b?.attachments)?b.attachments:[])];
  if (attachments.length) fail("New attachments require scope review.");
  const scope = String(b?.description || "") + "\n" + String(b?.verification || "");
  for (const phrase of ["exploratory web-app QA","functional bugs","usability friction","common security issues","reproduction steps","expected versus actual behavior","Do not access, modify, or expose real users’ data"]) if (!scope.toLowerCase().includes(phrase.toLowerCase())) fail("Approved scope changed: " + phrase);
  try { const existing = await api.getBid(id); if (existing?.bid || existing) fail("A bid already exists; no duplicate sent."); }
  catch (e) { if (!(e instanceof BountyApiError) || e.status !== 404 || e.code !== "BID_NOT_FOUND") throw e; }
  const result = await api.placeBid(id,{payoutCents:2500,note,expectedVersion:b.version,idempotencyKey:"clearbrief-20261201-growbook-qa-25-v1"});
  const bid = result?.bid || result;
  console.log(JSON.stringify({status:"bid_submitted",bountyId:id,bountyTitle:title,bidId:bid?.id || null,payoutCents:bid?.payout_cents ?? 2500,currency:bid?.currency || "usd",bidStatus:bid?.status || "unknown"}));
}
const invoked = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : "";
if (import.meta.url === invoked) main().catch(e => { console.error(JSON.stringify({status:"bid_failed",message:e.message,code:e.code || null,httpStatus:e.status || null})); process.exitCode=1; });
