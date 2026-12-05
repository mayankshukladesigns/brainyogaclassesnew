import type { Metadata } from "next";
import { ArticleLayout } from "@/components/blog/ArticleLayout";
import { articleMetadata, getPost } from "@/content/blogs";
import Body from "@/content/blog/blog-remove-fear-of-maths.mdx";

/* /blog-remove-fear-of-maths: live URL kept. Text in src/content/blog/blog-remove-fear-of-maths.mdx. */
export const metadata: Metadata = articleMetadata("maths");

export default function MathsArticle() {
  return (
    <ArticleLayout post={getPost("maths")}>
      <Body />
    </ArticleLayout>
  );
}
