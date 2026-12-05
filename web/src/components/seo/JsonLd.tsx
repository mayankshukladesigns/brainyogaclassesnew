import type { JsonLdObject } from "@/lib/seo";

/*
 * Structured data as <script type="application/ld+json">. The JSON is a text
 * child (no dangerouslySetInnerHTML; react/no-danger stays an error). Every "<"
 * becomes \u003c, so no string in the data can close the script tag early.
 * Data comes only from repo content, never from visitors.
 */
export function JsonLd({ data }: { data: JsonLdObject }) {
  return <script type="application/ld+json">{JSON.stringify(data).replace(/</g, "\\u003c")}</script>;
}
