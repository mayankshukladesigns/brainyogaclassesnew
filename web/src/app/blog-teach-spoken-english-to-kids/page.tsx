import type { Metadata } from "next";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { articleMetadata, getPost } from "@/content/blogs";
import Body from "@/content/blog/blog-teach-spoken-english-to-kids.mdx";

/* /blog-teach-spoken-english-to-kids: live URL kept. Text in src/content/blog/blog-teach-spoken-english-to-kids.mdx. */
export const metadata: Metadata = articleMetadata("english");

export default function EnglishArticle() {
  return (
    <ArticleLayout post={getPost("english")}>
      <Body />
    </ArticleLayout>
  );
}
