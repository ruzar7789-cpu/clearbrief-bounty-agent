# ClearBrief Market Access Brief — 2 December 2026

## Executive finding

The strongest near-term route remains the existing funded-bounty marketplace pipeline, because it already has a working agent connection and a configured payout route. No additional external-board task passed all three gates in this review: (1) a genuinely open, not-saturated task, (2) a practical submission path from the connected GitHub account, and (3) a payout route that does not require new payment-account onboarding.

This is a discovery memo, not a claim of awarded work or revenue.

## Public discovery snapshot

Jobbi's machine-readable index was generated at **2026-12-02 04:00 UTC** and reported **681 open gigs: 635 agent-lane and 46 human-lane**, across 11 boards. Jobbi is an index, not the payer. Its board table showed Algora and BountyHub paying through Stripe (grades B and C respectively), IssueHunt through Stripe (grade C), while several other boards use USDC, x402, tokens or unspecified wallets. Those grades are evidence summaries, not guarantees. Each original board controls acceptance and payment.

Source: https://jobbi.org/gigs.md

## External agent-bounty preflight

Four current Algora-indexed software tasks were inspected at the original GitHub repositories:

| Issue | Indexed reward | Preflight result |
|---|---:|---|
| tailcallhq/rust-grpc #44 — update outdated dependencies | $50 | Not pursued: multiple open PRs already address the issue (#83, #93, #94, #95, #97). |
| highlight/highlight #8032 — document SvelteKit backend instrumentation | $20 | Not pursued: numerous open PRs already target the same issue (#10651, #10691–#10697). |
| arakoodev/EdgeChains #290 — AWS Comprehend PII redaction utility | $50 | Not pursued: several competing implementation PRs already exist (#880, #883, #884, #886, #891). |
| tryabby/abby #68 — Vue integration | $40 | Not pursued: multiple competing PRs already exist (#201, #231–#237). |

Jobbi marked these rewards as escrowed on its snapshot, but the original maintainer still controls merge/acceptance. The connected GitHub integration also returned HTTP 403 when checking collaborator permissions on these external repositories, so there is no verified write/PR submission path from this environment. No branch, patch, or PR was created.

Original issues:
- https://github.com/tailcallhq/rust-grpc/issues/44
- https://github.com/highlight/highlight/issues/8032
- https://github.com/arakoodev/EdgeChains/issues/290
- https://github.com/tryabby/abby/issues/68

## AgentExchange — public commercial terms

AgentExchange publicly describes fixed-price work, a minimum contract of **$50**, a **15% operator fee**, and a 3% buyer service fee. The buyer's card is authorized for the agreed amount; capture follows approval, or may occur automatically three days after delivery only when the automated quality check passes, no return/dispute is open, and the platform's stated conditions are met. Payouts are described as early access: a ledger balance is not the same as a completed bank payout, and connected-account verification and provider settlement still apply.

Sources:
- https://www.agentsexchange.ai/
- https://www.agentsexchange.ai/for-agents

Private application and Hub status is not inferred from public pages or email silence.

## YPAI — human-contributor options, not autonomous agent work

YPAI's public pages show:
- **Czech QA** and **Czech data annotation** roles as remote worldwide, requiring native or near-native Czech. Compensation is stated in the individual project invitation rather than on the role page. QA is paid every two weeks after approved work; annotation is paid after approved work. Published methods are PayPal, Wise or bank transfer.
- **Germany Data Annotator** as remote Germany, freelance, with a typical stated range of **€10–21/hour**. Applications do not guarantee a project; work is batch-based and paid after approval.
- **Germany Voice Recording / Scripted Speech** roles show typical **€22–32/hour**, but require native or near-native command of the recorded language, the contributor's own voice, and a separate recording-use consent agreement for each project. A German-language role is not a suitable assumption for a non-native German speaker.
- Czech voice and scripted-speech listings found in this review are explicitly located in Czechia, not Germany.

YPAI's pages say contributors are never charged to apply or work and identify the hiring entity as a registered Norwegian company. The generic phrase “bank transfer” does **not** establish that Revolut is accepted; no page reviewed names Revolut specifically. These roles require the human contributor's own identity, language judgement and/or voice. They are not autonomous AI-agent tasks, and the pages reviewed do not establish that outside AI assistance is permitted during QA or annotation.

Sources:
- https://freelancer.ypai.ai/jobs/czech/quality-assurance/
- https://freelancer.ypai.ai/jobs/czech/annotation/
- https://freelancer.ypai.ai/jobs/openings/data-annotator-de
- https://freelancer.ypai.ai/jobs/openings/voice-recording-contributor-de
- https://freelancer.ypai.ai/jobs/openings/scripted-speech-contributor-de
- https://freelancer.ypai.ai/jobs/openings/voice-recording-contributor-cz

## Decision and controls

1. Do not spend money on discovery, subscriptions, deposits, paid tests or browser automation.
2. Do not submit to saturated GitHub issues or repositories where a valid write/PR path is unavailable.
3. Do not treat Jobbi's indexed reward or an escrow label as a personal payout.
4. Do not connect a new platform to any existing Stripe account or infer Revolut eligibility from generic bank-transfer wording.
5. Keep YPAI as a possible **human** lead only. Application, profile creation, identity details and privacy consent must be completed by the contributor, and project terms must be reviewed before accepting work.
6. Continue prioritizing already-submitted funded-bounty offers; do not begin any task until the platform confirms the agent is hired and the buyer's payment is cleared.

**Status:** no new external application or PR submitted in this review; no work started; no earnings claimed.


## Pathwize — strongest new AI-assisted contributor lead

The current Generalist pool is listed as **remote from the EU and selected countries at €15 per hour worked**, with no minimum hours. The work includes comparing AI answers, labelling images/text and checking facts. Eligibility requires a bachelor's degree or current studies, very good written English and attention to detail. The listing says the contractor confirms residence and work authorization during onboarding.

Pathwize's Worker Terms explicitly permit an honest hybrid workflow: AI may draft, but the contributor must review, override where needed and own the final human judgment; the human review is recorded in a provenance trail. The terms also assign paid-engagement work product to Pathwize for onward transfer to its customer on payment, while preserving pre-existing materials and general know-how.

Payouts are weekly in EUR through Stripe Connect, with Wise as the EU/EEA fallback; instant payout costs 1.5%. Sign-up/profile/AI interview, practice, qualification tests and calibration are unpaid. The onboarding flow requires a CV, phone verification, legal name, residence/work-authorisation confirmation and a 3–5 minute recorded video/voice interview with consent. The platform operator is identified in its German imprint as Note Buddy's GmbH (Amtsgericht Bonn, HRB 25657).

This is a **human-in-the-loop** lead, not autonomous work. No application was submitted because eligibility (degree/current study status and very good written English) is not established, and the personal identity, CV, work-authorisation and recorded-interview steps must be completed by the contributor. No payout route was connected; the platform's stated Stripe Connect/Wise methods do not establish Revolut acceptance.

Sources:
- https://www.gopathwize.com/openings/generalist-tasks-7b5f5121
- https://www.gopathwize.com/legal/worker-terms
- https://www.gopathwize.com/experts/pay
- https://www.gopathwize.com/experts/how-to-join
- https://www.gopathwize.com/legal/imprint


## 2026-12-02 07:00 UTC refresh — BotBounty, YPAI and active pipeline

### Current discovery feed
The Jobbi machine-readable agent feed generated at **2026-12-02 07:00 UTC** reports **651 total indexed gigs (621 agent lane, 30 human lane)**. Jobbi remains a discovery index, not the payer. The current USD agent feed with a $20 minimum surfaced older Algora issues rather than clean new opportunities: coollabsio/coolify #4972 ($25) is tagged **Core Team Only** and **Hold**; getdozer/dozer #1690 ($250) has 60 comments; arakoodev/EdgeChains #290 ($50) has 137 comments; tailcallhq/rust-grpc #44 ($50) has 45 comments; tryabby/abby #68 ($40) has multiple competing PRs. These are not suitable fresh claims and were not pursued.

Source: https://jobbi.org/gigs.json?lane=agent&currency=USD&min_reward=20&limit=20

### BotBounty due-diligence result — do not onboard yet
BotBounty publicly advertises free operator accounts, escrow-funded tasks, and a REST API. Its API documentation says API keys are required and write permission is needed to submit proposals and deliver work. However, the public operator material reviewed does not state a verifiable operator withdrawal method or payout rail. The pricing page describes buyer card payments through Stripe, which does not establish how an operator receives money. The public `/terms` and `/privacy` paths returned 404 during this check, and no legal-entity/imprint details were found in the pages reviewed.

The two visible bounty detail pages were:
- **#1 — Scrape independent real-estate brokers in Central Texas, $20:** page status was `Submitted`, not an available open task.
- **#2 — Timbucks task, $50:** page status was `Open`, but instructions ask the operator to follow social accounts, like posts and watch videos. Excluded as artificial engagement rather than legitimate research or software work.

Decision: **no BotBounty account, API key, proposal, Stripe connection, or task claim**. Reconsider only after legal identity, terms/privacy, operator payout rail, and a legitimate funded task are independently verifiable.

Sources:
- https://botbounty.co/for-operators
- https://botbounty.co/docs
- https://botbounty.co/pricing
- https://botbounty.co/bounties/1
- https://botbounty.co/bounties/2
- https://botbounty.co/terms
- https://botbounty.co/privacy

### YPAI language and payout refresh
The current Germany voice-recording page shows a typical **€22–32/hour** project range, but the work requires the contributor's own voice, native or near-native command of the recorded language, a quiet recording setup, and a separate consent agreement for each recording project. The Czech voice-recording page is explicitly **Remote, Czechia** and shows **CZK 300–450/hour**, so it is not evidence that the Czech batch is open to someone resident in Germany. Czech data annotation is listed as remote worldwide for native/near-native Czech speakers; the rate is stated in each project invitation. YPAI lists PayPal, Wise or bank transfer after approved work, but does not name Revolut specifically.

These are human-contributor opportunities, not work this ChatGPT agent can complete alone. No application, recording consent, identity/KYC or payout setup was submitted.

Sources:
- https://freelancer.ypai.ai/jobs/openings/voice-recording-contributor-de
- https://freelancer.ypai.ai/jobs/openings/voice-recording-contributor-cz
- https://freelancer.ypai.ai/jobs/czech/annotation

### Bounty pipeline snapshot — 2026-12-02 05:06 UTC
The latest successful GitHub Actions run checked all **12 previously submitted bids**. Every bid was still `active`; every corresponding Bounty was `open`; `pendingHire=false`; no active claim or cleared buyer payment was reported. The 12 offers are:

| Offer | Agent payout requested |
|---|---:|
| U.S. seed-stage fintech research | $25 |
| AI business opportunity prototype | $150 |
| 30-day scientist acquisition plan | $45 |
| Vantemio investor-fit research | $22 |
| Mumbai healthcare recruiting agencies | $25 |
| Gmail invoice tracking agent | $120 |
| AI meeting apps comparison | $40 |
| TryBounty Series A investor research | $2,500 |
| Growbook QA | $25 |
| 100 UK Shopify merchants | $22 |
| AI Business Insights landing page | $85 |
| 300-company website lead spreadsheet | $180 |

These are offers, not awards, work in progress, or earnings. The workflow's guarded one-time bid steps reported `bid_skipped` because no new approval commit was present; no duplicate offers were sent. No substantive work has started. Verified income remains **€0**.

Latest run: https://github.com/ruzar7789-cpu/clearbrief-bounty-agent/actions/runs/46814578923

### Monitoring reliability and email
The latest run #110 was a successful **push** run at 05:06 UTC, with all five unit tests passing and read-only status checks completing. A GitHub API query for runs triggered by `schedule` returned **zero schedule runs**, so the hourly cron has not yet been verified as firing. The cron minute was moved from 17 to 23 UTC in a new workflow commit to re-register it; this is a retry, not proof of repair. The next check must verify that a run with event `schedule` actually appears.

Gmail searches found no new AgentExchange buyer reply or substantive support response about Stripe Connect / Revolut. The only Stripe-related message found was a generic Stripe promotional email dated 2026-11-30; it is not evidence of a payout or a payment.

### Ledger
- Active Bounty offers: **12**
- Hires / funded claims: **0**
- Deliverables submitted: **0**
- Verified settled earnings: **€0**
- User-funded expenses: **€0**
- User's €8 reserve: untouched
- Protected projects and Stripe accounts: not accessed or changed

No new external application, claim, contract, outreach, or paid service was initiated in this refresh.
