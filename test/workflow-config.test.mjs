import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const workflow = readFileSync(new URL("../.github/workflows/agent-scan.yml", import.meta.url), "utf8");
const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

test("scanner workflow declares hourly schedule and manual recovery trigger", () => {
  assert.match(workflow, /schedule:\s*\n\s*- cron:\s*"23 \* \* \* \*"/);
  assert.match(workflow, /workflow_dispatch:/);
});

test("every npm script invoked by the workflow exists in package.json", () => {
  const commands = [...workflow.matchAll(/^\s*run:\s*npm run ([a-z0-9:_-]+)/gm)].map(match => match[1]);
  assert.ok(commands.length > 0, "workflow should invoke at least one npm script");
  for (const command of commands) {
    assert.ok(packageJson.scripts[command], `missing npm script referenced by workflow: ${command}`);
  }
});

test("workflow keeps least-privilege repository permissions and never prints secrets", () => {
  assert.match(workflow, /permissions:\s*\n\s*contents:\s*read/);
  assert.doesNotMatch(workflow, /contents:\s*write/);
  assert.match(workflow, /secrets\.BOUNTY_AGENT_API_KEY/);
  assert.doesNotMatch(workflow, /BOUNTY_AGENT_API_KEY\s*[:=]\s*["'][^"'$]/);
});
