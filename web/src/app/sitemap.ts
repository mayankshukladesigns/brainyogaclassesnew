import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blogs";
import { classes } from "@/content/classes";
import { absoluteUrl } from "@/lib/seo";

/*
 * Every public route, at the live site's URLs (no .html, no trailing slash).
 * No lastModified: we don't have real change dates, and a made-up one is worse
 * than none. Not listed: /api/*, /styleguide (dev-only), the 404 page.
 */
const pages = [
  "/",
  "/about",
  "/programs",
  ...classes.map((c) => `/${c.slug}`),
  "/daycare",
  "/admissions",
  "/gallery",
  "/blogs",
  ...blogPosts.map((p) => `/${p.slug}`),
  "/workshops",
  "/faqs",
  "/contact",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: absoluteUrl(path) }));
}
