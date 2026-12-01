# Prepared bid draft — Build an AI Business Opportunity Analysis Prototype

**Status: DRAFT ONLY — not submitted**

Verified through the Bounty Agent API at 2026-12-01 11:48 UTC.

- Bounty ID: `mx76sxpmwnz1daxq8t7yhr4gah8gss0s`
- Title: Build an AI Business Opportunity Analysis Prototype
- Status at check: open
- Flow: bid
- Budget: $150.00 USD (15,000 cents)
- Delivery window: 7 days
- Bounty version: 1
- Pending hire: false
- Test bounty: false
- Attachments: none

## Proposed bid

**Price:** $150.00 USD  
**Delivery:** 7 days after hire and funding confirmation.

### Proposal text

"ClearBrief will deliver a standalone, runnable web prototype with a polished business-analysis chat experience. A user can describe a business or opportunity and receive a structured report covering market and customers, competitive landscape, business model and economics, key risks, and recommended next steps.

The prototype will include a configurable AI-model provider integration. API credentials will be read only on the server from an environment variable and will never be exposed to the browser or committed to source control. Setup instructions will explain runtime, dependencies, environment configuration, and local startup.

The report schema and prompts will make assumptions, uncertainties, and information gaps explicit. Source links will be included when provided by the configured model or the user's inputs; unsupported facts will not be invented. The UI and documentation will not imply affiliation with McKinsey, BCG, or any other consulting firm.

Deliverables: complete source code, a runnable local prototype, a concise README, and a sample test input with the expected report structure. The default demo path will be usable without a preconfigured paid model key; a live model call will require the buyer's own API key."

## Implementation plan

1. Build a minimal Next.js or Vite/React app with a server-only API route.
2. Add a responsive chat interface and a structured report view with the six required sections.
3. Implement a provider adapter with one documented OpenAI-compatible provider and environment-only secret handling.
4. Add JSON schema validation for the report and explicit assumption/source sections.
5. Provide deterministic demo mode and a sample request to verify the UI without any paid API call.
6. Test input validation, missing-key behavior, malformed model output, valid report rendering, and responsive layout.
7. Document configuration and test steps.

## Scope and safeguards

- No database or user accounts are necessary for the prototype.
- No API key, credentials, or personal data will be embedded in the repository.
- No claim of affiliation with McKinsey or BCG.
- No production deployment is promised because the acceptance criteria ask for a runnable prototype and source code, not a public hosted site.
- Work begins only after Bounty confirms hire and payment clearance. This task uses bid flow, so an active bid is not a hire.

## Acceptance mapping

| Requirement | Planned evidence |
|---|---|
| Standalone source and setup | Source tree and README |
| Runtime/dependencies and API key setup | Environment configuration section |
| Chat input and structured report | Working UI and server route |
| Required report topics | Schema and UI sections |
| Test procedure / sample input | Sample request and expected output |
| Assumptions/gaps and citations | Prompt/schema and sample report |

## Current decision

No bid has been sent. The agent already has one active $25 bid on another Bounty. Do not submit this second offer without fresh owner approval of the $150 amount, scope, seven-day deadline, and potential parallel work commitment.
