import createMDX from "@next/mdx";
import type { NextConfig } from "next";

/*
 * Security configuration (see SECURITY.md and design-handoff/SECURITY-PROMPT.md §1–2).
 *
 * - Every page stays statically rendered, so there are no per-request nonces; SRI hashes Next's bootstrap chunks.
 * - Deliberately NOT enabled: cacheComponents, partial prefetching / PPR, edge runtime,
 *   server actions, next/og, remote images. Several 2026 advisories were in those features.
 */

const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  // 'unsafe-inline': tested 5 Dec 2026 on Next 16.4.6 — SRI hashes Next's bootstrap chunks, but
  // Next still writes the RSC payload as inline <script>self.__next_f.push(…)</script> tags
  // (different on every page), which a hash-only policy blocks and hydration breaks.
  // SECURITY-PROMPT §2.3 fallback; recorded in SECURITY.md. Re-test after each Next upgrade.
  // 'unsafe-eval' only in development (React uses eval for debugging stacks).
  `script-src 'self' 'unsafe-inline' https://*.googletagmanager.com${isDev ? " 'unsafe-eval'" : ""}`,
  // React style attributes and Motion need inline styles. Style injection is low risk.
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  // Only for the Google Maps embed on /contact.
  "frame-src https://www.google.com",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  // No `preload` yet: Mayank decides that after a month of clean HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/*
 * The old static site served each page as /<page>.html too (Vercel cleanUrls). Those
 * addresses move permanently to the clean URL. Fixed destinations only, never taken
 * from the request (SECURITY-PROMPT §1.10).
 */
const livePages = [
  "about", "programs", "abacus-classes", "vedic-maths-classes", "hindi-classes",
  "handwriting-improvement-classes", "public-speaking-classes", "tuition-classes",
  "spoken-english-classes", "art-and-craft-classes", "personality-development-classes",
  "calligraphy-classes", "daycare", "admissions", "gallery", "blogs",
  "blog-improve-memory-in-children", "blog-improve-concentration-in-children",
  "blog-remove-fear-of-maths", "blog-teach-spoken-english-to-kids", "workshops", "faqs", "contact",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  reactStrictMode: true,

  // BotID's browser side only runs in builds made on Vercel (see src/instrumentation-client.ts).
  env: {
    NEXT_PUBLIC_BOTID: process.env.VERCEL === "1" ? "1" : "0",
  },

  // Local images only: no remotePatterns/domains, and SVG through next/image stays off.
  images: {
    formats: ["image/avif", "image/webp"],
  },

  experimental: {
    // Subresource Integrity on Next's bootstrap chunks (page chunks aren't hashed in 16.4.6; see SECURITY.md).
    sri: { algorithm: "sha256" },
  },

  async redirects() {
    return [
      { source: "/index", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      ...livePages.map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
    ];
  },

  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },
};

// Blog articles are MDX files in src/content/blog/, imported by their pages and compiled at
// build time. No remark/rehype plugins, so no raw HTML (SECURITY-PROMPT §1.6).
const withMDX = createMDX({});

export default withMDX(nextConfig);
