import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

/*
 * Every page in the sitemap, for a first visit and with analytics declined and
 * allowed: it loads with status 200, and the browser reports no CSP violation,
 * no console error and no uncaught exception (SECURITY-PROMPT §7).
 *
 * Requests to other sites (Google Analytics, the Maps embed) are answered with an
 * empty stub, so the test never talks to Google. The CSP is checked by the
 * browser before a request is made, so a blocked one still shows up as a violation.
 */
const CONSENT_KEY = "by-analytics-consent";
const states = ["first visit", "declined", "allowed"] as const;

// Pages come from the built sitemap (read from disk: Playwright lists the tests
// before it starts the server). It holds production URLs; the paths are the same.
const paths = [
  ...readFileSync(".next/server/app/sitemap.xml.body", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g),
].map((m) => new URL(m[1]).pathname);

async function stubOtherSites(page: Page) {
  await page.route(/^https?:\/\/(?!localhost[:/])/, (route) => {
    const type = route.request().resourceType();
    if (type === "script") return route.fulfill({ status: 200, contentType: "application/javascript", body: "" });
    if (type === "document") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stub</title>" });
    return route.fulfill({ status: 204, body: "" });
  });
}

test("sitemap lists the pages", () => {
  expect(paths.length).toBeGreaterThanOrEqual(25);
});

for (const state of states) {
  test.describe(`analytics ${state}`, () => {
    for (const path of paths) {
      test(`${path}`, async ({ page }) => {
        const problems: string[] = [];
        page.on("console", (msg) => {
          if (msg.type() === "error") problems.push(`console: ${msg.text()}`);
        });
        page.on("pageerror", (err) => problems.push(`exception: ${err.message}`));
        const googleRequests: string[] = [];
        page.on("request", (req) => {
          if (/google-analytics\.com|googletagmanager\.com/.test(req.url())) googleRequests.push(req.url());
        });

        await stubOtherSites(page);
        await page.addInitScript(
          ([key, value]) => {
            if (value) localStorage.setItem(key, value);
            else localStorage.removeItem(key);
            (window as unknown as { __csp: string[] }).__csp = [];
            document.addEventListener("securitypolicyviolation", (e) => {
              (window as unknown as { __csp: string[] }).__csp.push(`${e.violatedDirective} blocked ${e.blockedURI}`);
            });
          },
          [CONSENT_KEY, state === "declined" ? "denied" : state === "allowed" ? "granted" : ""] as const,
        );

        const response = await page.goto(path, { waitUntil: "load" });
        expect(response?.status(), "status").toBe(200);

        // Scroll through so lazy images, videos and in-view animations load too.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 600) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 40));
          }
        });
        await page.waitForLoadState("networkidle");

        // With a GA ID in the build: the card shows only on a first visit, and Google's
        // script is requested only after "Allow analytics" (SECURITY-PROMPT §4).
        const hasAnalytics = (await page.content()).includes(CONSENT_KEY);
        if (hasAnalytics) {
          const html = page.locator("html");
          if (state === "first visit") await expect(html).toHaveClass(/consent-ask/);
          else await expect(html).not.toHaveClass(/consent-ask/);
          expect(googleRequests.length > 0, `Google requests: ${googleRequests.join(", ")}`).toBe(state === "allowed");
        } else {
          expect(googleRequests, "no GA ID in this build, so nothing goes to Google").toEqual([]);
        }

        const csp = await page.evaluate(() => (window as unknown as { __csp: string[] }).__csp);
        expect([...csp.map((v) => `csp: ${v}`), ...problems]).toEqual([]);
      });
    }
  });
}
