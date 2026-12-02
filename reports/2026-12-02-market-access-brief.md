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
