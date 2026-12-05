import { expect, test, type APIResponse } from "@playwright/test";

/*
 * Response headers, redirects and the 404 page (SECURITY-PROMPT §2, §7).
 * The same checks as `curl -sI` on an HTML page, a static file and /api/*.
 */
function expectSecurityHeaders(res: APIResponse) {
  const h = res.headers();
  const csp = h["content-security-policy"] ?? "";
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("object-src 'none'");
  expect(csp).toContain("base-uri 'self'");
  expect(csp).toContain("form-action 'self'");
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).not.toContain("unsafe-eval");
  expect(h["strict-transport-security"]).toBe("max-age=63072000; includeSubDomains");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["permissions-policy"]).toContain("camera=()");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["cross-origin-opener-policy"]).toBe("same-origin");
  expect(h["x-powered-by"]).toBeUndefined();
}

test("HTML page has every security header", async ({ request }) => {
  const res = await request.get("/");
  expect(res.status()).toBe(200);
  expectSecurityHeaders(res);
});

test("static chunk: security headers, long cache, no source map", async ({ request }) => {
  const html = await (await request.get("/")).text();
  const chunk = html.match(/\/_next\/static\/[^"']+\.js/)?.[0];
  expect(chunk, "a script chunk in the home page").toBeTruthy();
  const res = await request.get(chunk!);
  expect(res.status()).toBe(200);
  expectSecurityHeaders(res);
  expect(res.headers()["cache-control"]).toContain("immutable");
  expect((await request.get(`${chunk}.map`)).status()).toBe(404);
});

test("scripts are same-origin; Next's bootstrap chunks carry SRI hashes", async ({ request }) => {
  const html = await (await request.get("/")).text();
  const tags = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"[^>]*>/g)];
  expect(tags.length).toBeGreaterThan(0);
  for (const [tag, src] of tags) expect(src, tag).toMatch(/^\/_next\/static\//);
  // Next 16.4.6 hashes its runtime and main chunks, not the page/layout chunks (SECURITY.md, "SRI").
  const runtime = tags.find(([, src]) => /\/turbopack-[^/]+\.js$/.test(src));
  expect(runtime?.[0], "Turbopack runtime chunk").toMatch(/integrity="sha256-/);
});

test("/api/health: ok, no-store, noindex, security headers", async ({ request }) => {
  const res = await request.get("/api/health");
  expect(res.status()).toBe(200);
  expect(await res.json()).toEqual({ ok: true });
  expect(res.headers()["cache-control"]).toContain("no-store");
  expect(res.headers()["x-robots-tag"]).toBe("noindex");
  expectSecurityHeaders(res);
});

test("/api/enquiry only accepts POST", async ({ request }) => {
  const res = await request.get("/api/enquiry");
  expect(res.status()).toBe(405);
  expect(res.headers()["cache-control"]).toContain("no-store");
});

test("unknown page: 404, noindex, security headers", async ({ request }) => {
  const res = await request.get("/no-such-page");
  expect(res.status()).toBe(404);
  expect(await res.text()).toMatch(/<meta name="robots" content="[^"]*noindex/);
  expectSecurityHeaders(res);
});

for (const [from, to] of [
  ["/about.html", "/about"],
  ["/abacus-classes.html", "/abacus-classes"],
  ["/blog-remove-fear-of-maths.html", "/blog-remove-fear-of-maths"],
  ["/contact.html", "/contact"],
  ["/index.html", "/"],
  ["/index", "/"],
]) {
  test(`old address ${from} moves permanently to ${to}`, async ({ request }) => {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status()).toBe(308);
    expect(res.headers()["location"]).toBe(to);
  });
}

test("open redirects are not possible through the .html redirects", async ({ request, baseURL }) => {
  // Absolute URLs, so "//evil.example/…" stays a path on this site instead of a new host.
  for (const path of ["//evil.example/about.html", "/%2F%2Fevil.example.html", "/about.html?next=https://evil.example"]) {
    const res = await request.get(`${baseURL}${path}`, { maxRedirects: 0 });
    const location = res.headers()["location"];
    if (!location) continue; // no redirect at all (e.g. a 404) is fine
    // Next may answer "//evil.example/x" with the local path "/evil.example/x": still this site.
    expect(location, path).not.toMatch(/^(?:\/\/|\/\\|[a-z]+:)/i);
    expect(new URL(location, baseURL).origin, path).toBe(new URL(baseURL!).origin);
  }
});

test("robots.txt, sitemap.xml and security.txt are served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Disallow: /api/");
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  const sec = await request.get("/.well-known/security.txt");
  expect(sec.status()).toBe(200);
  const text = await sec.text();
  expect(text).toMatch(/^Contact: /m);
  const expires = text.match(/^Expires: (.+)$/m)?.[1];
  expect(expires && Date.parse(expires) > Date.now(), "security.txt not expired").toBe(true);
});
