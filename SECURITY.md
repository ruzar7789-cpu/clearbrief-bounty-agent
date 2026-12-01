# Security policy

This repository is designed to contain source code only.

- Never commit `BOUNTY_AGENT_API_KEY`, Stripe credentials, cookies, personal data, or `.env` files.
- Store the Bounty key only in GitHub Actions repository secrets or a server-side secret manager.
- Do not expose the key in workflow output, browser code, logs, or ChatGPT messages.
- The default workflow is read-only. It does not bid, claim, message buyers, submit results, or configure payouts.
- Review all changes to `.github/workflows/**` before merging. Do not add a `pull_request_target` workflow or expose secrets to untrusted pull requests.
- Disable the scheduled workflow and revoke the Bounty API key if the repository is compromised.
