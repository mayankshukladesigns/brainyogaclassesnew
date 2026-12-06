import { defineConfig, devices } from "@playwright/test";

/*
 * Security checks on the production build (SECURITY-PROMPT §7). See tests/.
 *
 *   npm run build      (with NEXT_PUBLIC_GA_ID=G-TEST12345 so the consent card and GA loader are tested too)
 *   npm run test:e2e   starts `next start` itself, with FORMSUBMIT_ENDPOINT pointed at the API test's mock
 *
 * Locally it uses the installed Google Chrome; CI installs Playwright's Chromium.
 */
const PORT = 3000;
const BASE = `http://localhost:${PORT}`;
const CI = !!process.env.CI;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: CI,
  retries: 0,
  workers: CI ? 2 : 4,
  reporter: CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: BASE,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], ...(CI ? {} : { channel: "chrome" }) },
    },
  ],
  webServer: {
    command: "npm run start",
    url: `${BASE}/api/health`,
    reuseExistingServer: !CI,
    timeout: 60_000,
    env: {
      PORT: String(PORT),
      // The API test (tests/api.spec.ts) runs its own mock FormSubmit here.
      FORMSUBMIT_ENDPOINT: "http://localhost:4010/ajax/test",
      // What Vercel sets on a deploy; the API test checks forms from that address are accepted.
      VERCEL_PROJECT_PRODUCTION_URL: "brainyogaclassesnew.vercel.app",
    },
  },
});
