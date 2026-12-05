/**
 * Anchor id for an article heading: lower case, every run of other characters
 * becomes "-", trimmed, at most 48 characters. Must match the slug() used to
 * build the "In this article" lists in src/content/blogs.ts.
 */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}
