# Security policy

This repository is designed to contain source code only.

- Never commit `BOUNTY_AGENT_API_KEY`, Stripe credentials, cookies, personal data, or `.env` files.
- Store the Bounty key only in GitHub Actions repository secrets or a server-side secret manager.
- Do not expose the key in workflow output, browser code, logs, or ChatGPT messages.
- The scanner and bid-status checks are read-only.
- The workflow also contains narrowly scoped one-time bid commands. They require an exact, pre-authorized approval commit and revalidate the bounty, amount, version, currency, and existing bid before sending. If any check fails, the command skips or exits without submitting.
- No workflow step accepts a contract, claims a bounty, sends buyer messages, or submits deliverables.
- Workflow permissions are limited to `contents: read`.
- Review all changes to `.github/workflows/**` before merging. Do not add a `pull_request_target` workflow or expose secrets to untrusted pull requests.
- Disable the scheduled workflow and revoke the Bounty API key if the repository is compromised.
