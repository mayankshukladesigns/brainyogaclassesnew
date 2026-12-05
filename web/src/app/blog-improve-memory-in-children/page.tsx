import type { Metadata } from "next";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { articleMetadata, getPost } from "@/content/blogs";
import Body from "@/content/blog/blog-improve-memory-in-children.mdx";

/* /blog-improve-memory-in-children: live URL kept. Text in src/content/blog/blog-improve-memory-in-children.mdx. */
export const metadata: Metadata = articleMetadata("memory");

export default function MemoryArticle() {
  return (
    <ArticleLayout post={getPost("memory")}>
      <Body />
    </ArticleLayout>
  );
}
