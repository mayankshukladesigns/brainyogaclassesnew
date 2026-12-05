import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/* Everyone may crawl everything except the form endpoint (SECURITY-PROMPT §2). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
