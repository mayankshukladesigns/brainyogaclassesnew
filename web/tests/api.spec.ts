import { spawnSync } from "node:child_process";
import { expect, test } from "@playwright/test";

/*
 * /api/enquiry: runs scripts/test-enquiry-api.mjs (validation, honeypot, timing,
 * size limit, content type, FormSubmit failure and timeout, no echo of input)
 * against the server Playwright started with FORMSUBMIT_ENDPOINT on the mock.
 */
test("enquiry API suite passes", async ({ baseURL }) => {
  test.setTimeout(120_000);
  const run = spawnSync(process.execPath, ["scripts/test-enquiry-api.mjs"], {
    env: { ...process.env, SITE: baseURL },
    encoding: "utf8",
    timeout: 110_000,
  });
  const output = `${run.stdout}${run.stderr}`;
  expect(run.status, output).toBe(0);
  expect(output).toContain("All passed");
});
