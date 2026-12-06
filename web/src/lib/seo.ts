import type { Metadata } from "next";
import { site } from "@/content/site";

/*
 * Metadata and JSON-LD helpers (BUILD-BRIEF §6, CLAUDE-CODE-PROMPT §9).
 *
 * A page's `openGraph` object replaces the layout's instead of merging with it,
 * so every page builds its full metadata here: title, live description,
 * canonical, Open Graph (en_IN, site name, image) and Twitter card.
 *
 * Facts in the JSON-LD come only from the live site (website/index.html JSON-LD)
 * and src/content/site.ts (opening hours from the client, 6 Dec 2026). No prices.
 */

/** The live site's share image (website/images/og-image.jpg, 1200 × 630, no metadata). */
export const ogImage = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Sumaan ma’am with smiling students in a Brain Yoga classroom",
} as const;

export function absoluteUrl(path: string): string {
  return path === "/" ? `${site.url}/` : `${site.url}${path}`;
}

type PageMeta = {
  /** The full <title> (used as-is, no template). */
  title: string;
  description: string;
  /** Route path, e.g. "/about"; "/" for the homepage. */
  path: string;
  type?: "website" | "article";
};

export function pageMetadata({ title, description, path, type = "website" }: PageMeta): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: site.locale,
      siteName: site.name,
      url: path,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

/* ---------------------------------------------------------------- JSON-LD */

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
export type JsonLdObject = { [key: string]: Json };

const ORG_ID = `${site.url}/#organization`;

/** EducationalOrganization + LocalBusiness, on every page (root layout). */
export function organizationLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": ORG_ID,
    name: site.name,
    url: `${site.url}/`,
    logo: absoluteUrl("/images/logo.webp"),
    image: absoluteUrl(ogImage.url),
    description: site.blurb,
    email: site.email,
    telephone: "+91-9818423645",
    founder: { "@type": "Person", name: site.founder },
    address: { "@type": "PostalAddress", ...site.address },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    hasMap: site.mapsHref,
    openingHoursSpecification: site.hours.schema.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...h.days],
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: "Raj Nagar Extension, Ghaziabad",
    sameAs: site.socials.map((s) => s.href),
  };
}

/** Breadcrumb trail; the last item (the current page) has no link, as Google allows. */
export function breadcrumbLd(items: readonly { label: string; href?: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

/** FAQPage for the questions shown on a page (answers as plain text). */
export function faqLd(items: readonly { q: string; a: string }[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Course on a class page. No price or fee (CLAUDE-CODE-PROMPT §9: not without the client's OK). */
export function courseLd({ name, description, path }: { name: string; description: string; path: string }): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: ["en-IN", "hi-IN"],
    provider: { "@type": "EducationalOrganization", "@id": ORG_ID, name: site.name, url: `${site.url}/` },
  };
}

/** Article on a blog post. `published` is YYYY-MM-DD (assumed dates, src/content/blogs.ts). */
export function articleLd({
  headline,
  description,
  path,
  published,
}: {
  headline: string;
  description: string;
  path: string;
  published: string;
}): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl(ogImage.url),
    inLanguage: "en-IN",
    datePublished: published,
    author: { "@type": "Organization", "@id": ORG_ID, name: site.name, url: `${site.url}/` },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: site.name, logo: absoluteUrl("/images/logo.webp") },
  };
}
