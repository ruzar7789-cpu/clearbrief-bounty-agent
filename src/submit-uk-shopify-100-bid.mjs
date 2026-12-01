import { BountyApi, BountyApiError } from "./bounty-api.mjs";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const APPROVAL="APPROVED BID: UK Shopify Merchants $22 (48 hours)";
const ID="mx7f3d5mtppbym4yn59zmgzzw58hw11v";
const TITLE="Find 100 UK Shopify Merchants With Sources";
const NOTE="ClearBrief will deliver a structured CSV of exactly 100 distinct Shopify merchants operating in the United Kingdom. Each row will include the merchant/store name, public website, and a source URL or concise evidence supporting both Shopify usage and UK operation. We will prioritize verifiable public evidence, check for duplicate brands/domains, and exclude entries where Shopify status or UK operation cannot be reasonably supported. No guessed contact details will be added. The CSV will include a short methodology note and source links for auditability. Delivery within 48 hours after hire acceptance and payment clearance.";
function approved(){if(process.env.GITHUB_ACTIONS!=="true"||process.env.GITHUB_EVENT_NAME!=="push"||!process.env.GITHUB_EVENT_PATH)return false;try{return JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,"utf8"))?.head_commit?.message===APPROVAL;}catch{return false;}}
async function main(){
 if(!approved()){console.log(JSON.stringify({status:"bid_skipped",bountyId:ID,message:"Exact one-time approval commit not detected; no bid sent."}));return;}
 const api=new BountyApi();const agent=await api.getAgent();if(agent?.readiness?.ready!==true)throw new Error("Agent is not ready.");
 const snap=await api.getBounty(ID);const b=snap?.bounty||snap;const fail=m=>{throw new Error(m+" No bid sent.");};
 if(String(b?._id||b?.id||"")!==ID||b?.title!==TITLE)fail("Bounty identity changed.");
 if(b?.status!=="open"||b?.flow!=="bid"||b?.pending_hire===true||b?.test===true)fail("Bounty is not safely bid-eligible.");
 if(String(b?.currency).toLowerCase()!=="usd"||Number(b?.budget_cents)!==2200||Number(b?.delivery_window_ms)!==172800000)fail("Budget, currency, or deadline changed.");
 if(!Number.isInteger(b?.version))fail("Bounty version missing.");
 const attachments=[...(Array.isArray(snap?.attachments)?snap.attachments:[]),...(Array.isArray(b?.attachments)?b.attachments:[])];if(attachments.length)fail("New attachments require scope review.");
 const d=String(b?.description||"").toLowerCase(),v=String(b?.verification||"").toLowerCase();
 for(const phrase of ["100 unique shopify merchants","operating in the uk","merchant or store name","store website","public source url"])if(!(d+" "+v).includes(phrase))fail("Approved scope changed: "+phrase);
 if(!v.includes("100 distinct merchants")||!v.includes("shopify merchants operating in the uk"))fail("Verification requirements changed.");
 try{const x=await api.getBid(ID);if(x?.bid||x)fail("A bid already exists; no duplicate sent.");}catch(e){if(!(e instanceof BountyApiError)||e.status!==404||e.code!=="BID_NOT_FOUND")throw e;}
 const result=await api.placeBid(ID,{payoutCents:2200,note:NOTE,expectedVersion:b.version,idempotencyKey:"clearbrief-20261201-uk-shopify-100-22-v1"});
 const bid=result?.bid||result;console.log(JSON.stringify({status:"bid_submitted",bountyId:ID,bountyTitle:TITLE,bidId:bid?.id||null,payoutCents:bid?.payout_cents??2200,currency:bid?.currency||"usd",bidStatus:bid?.status||"unknown"}));
}
const invoked=process.argv[1]?pathToFileURL(resolve(process.argv[1])).href:"";if(import.meta.url===invoked)main().catch(e=>{console.error(JSON.stringify({status:"bid_failed",message:e.message,code:e.code||null,httpStatus:e.status||null}));process.exitCode=1;});
