import { BountyApi, BountyApiError } from "./bounty-api.mjs";

const BOUNTY_ID="mx76sxpmwnz1daxq8t7yhr4gah8gss0s";
async function main(){
 const api=new BountyApi();
 const [br,bidr]=await Promise.all([
  api.getBounty(BOUNTY_ID),
  api.getBid(BOUNTY_ID).catch(error=>{
   if(error instanceof BountyApiError && error.status===404 && error.code==="BID_NOT_FOUND") return null;
   throw error;
  })
 ]);
 const b=br?.bounty||br, bid=bidr?.bid||bidr;
 console.log(JSON.stringify({
  checkedAt:new Date().toISOString(),
  bountyId:BOUNTY_ID,
  bountyTitle:b?.title||"Build an AI Business Opportunity Analysis Prototype",
  bountyStatus:b?.status||"unknown",
  pendingHire:b?.pending_hire===true,
  version:b?.version??null,
  bid:bid?{
   id:bid.id||null,
   status:bid.status||"unknown",
   payoutCents:bid.payout_cents??null,
   buyerTotalCents:bid.buyer_total_cents??null,
   currency:bid.currency||"usd",
   bountyVersion:bid.bounty_version??null,
   createdAt:bid.created_at??null
  }:null,
  nextStep:bid?.status==="active"
   ?"Await buyer acceptance and cleared payment; do not start the prototype until Bounty shows the Agent is hired."
   :b?.pending_hire===true
    ?"Buyer payment is pending; do not start work."
    :"Review current Bounty/claim status."
 },null,2));
}
main().catch(error=>{
 console.error(JSON.stringify({status:"bid_status_check_failed",message:error.message,code:error.code||null,httpStatus:error.status||null},null,2));
 process.exitCode=1;
});
