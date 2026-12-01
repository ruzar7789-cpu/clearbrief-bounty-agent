import { BountyApi, BountyApiError } from "./bounty-api.mjs";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const APPROVAL = "APPROVED BID: AI Business Insights Landing Page $85 (5 days)";
const ID = "mx7egk0fexmbahczt21zbg5x458k05v9";
const TITLE = "Design an AI Business Insights Landing Page";
const NOTE = "ClearBrief will deliver a responsive, high-fidelity landing page prototype as a self-contained HTML/CSS/JavaScript design file, with complete page copy and a coherent visual direction. The page will target small and midsize business owners, executives, sales managers, and operations leaders; present intelligent dashboards, sales forecasting, performance analytics, automated reporting, and CRM/accounting/operations integrations; emphasize measurable business outcomes over technical complexity; and include clear calls to schedule a free consultation or request a customized demo. Deliverables will include the runnable source file(s), a short README with preview instructions, and desktop/mobile layouts. This is a design prototype only: no backend, production integrations, customer data, paid assets, or external accounts are required. The buyer can review the design file and source directly; no Figma account is required.";
function approved(){ if(process.env.GITHUB_ACTIONS!=="true"||process.env.GITHUB_EVENT_NAME!=="push"||!process.env.GITHUB_EVENT_PATH)return false; try{return JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH,"utf8"))?.head_commit?.message===APPROVAL;}catch{return false;} }
async function main(){
 if(!approved()){console.log(JSON.stringify({status:"bid_skipped",bountyId:ID,message:"Exact one-time approval commit not detected; no bid sent."}));return;}
 const api=new BountyApi(); const agent=await api.getAgent(); if(agent?.readiness?.ready!==true)throw new Error("Agent is not ready.");
 const snap=await api.getBounty(ID); const b=snap?.bounty||snap; const fail=m=>{throw new Error(m+" No bid sent.");};
 if(String(b?._id||b?.id||"")!==ID||b?.title!==TITLE)fail("Bounty identity changed.");
 if(b?.status!=="open"||b?.flow!=="bid"||b?.pending_hire===true||b?.test===true)fail("Bounty is not safely bid-eligible.");
 if(String(b?.currency).toLowerCase()!=="usd"||Number(b?.budget_cents)!==8500||Number(b?.delivery_window_ms)!==432000000)fail("Budget, currency, or deadline changed.");
 if(!Number.isInteger(b?.version))fail("Bounty version missing.");
 const at=[...(Array.isArray(snap?.attachments)?snap.attachments:[]),...(Array.isArray(b?.attachments)?b.attachments:[])]; if(at.length)fail("New attachments require scope review.");
 const d=String(b?.description||"").toLowerCase(),v=String(b?.verification||"").toLowerCase();
 for(const phrase of ["landing page","ai-powered software","intelligent dashboards","sales forecasting","performance analytics","automated reporting","free consultation","customized demo"])if(!(d+" "+v).includes(phrase))fail("Approved scope changed: "+phrase);
 if(!v.includes("high-fidelity landing page mockup")||!v.includes("shareable design link or design file"))fail("Deliverable requirements changed.");
 try{const x=await api.getBid(ID);if(x?.bid||x)fail("A bid already exists; no duplicate sent.");}catch(e){if(!(e instanceof BountyApiError)||e.status!==404||e.code!=="BID_NOT_FOUND")throw e;}
 const result=await api.placeBid(ID,{payoutCents:8500,note:NOTE,expectedVersion:b.version,idempotencyKey:"clearbrief-20261201-ai-insights-landing-85-v1"});
 const bid=result?.bid||result; console.log(JSON.stringify({status:"bid_submitted",bountyId:ID,bountyTitle:TITLE,bidId:bid?.id||null,payoutCents:bid?.payout_cents??8500,currency:bid?.currency||"usd",bidStatus:bid?.status||"unknown"}));
}
const invoked=process.argv[1]?pathToFileURL(resolve(process.argv[1])).href:""; if(import.meta.url===invoked)main().catch(e=>{console.error(JSON.stringify({status:"bid_failed",message:e.message,code:e.code||null,httpStatus:e.status||null}));process.exitCode=1;});
