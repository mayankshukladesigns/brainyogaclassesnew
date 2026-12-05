import type { Metadata } from "next";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { articleMetadata, getPost } from "@/content/blogs";
import Body from "@/content/blog/blog-improve-concentration-in-children.mdx";

/* /blog-improve-concentration-in-children: live URL kept. Text in src/content/blog/blog-improve-concentration-in-children.mdx. */
export const metadata: Metadata = articleMetadata("concentration");

export default function ConcentrationArticle() {
  return (
    <ArticleLayout post={getPost("concentration")}>
      <Body />
    </ArticleLayout>
  );
}
