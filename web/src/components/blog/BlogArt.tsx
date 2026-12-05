import { ViewTransition } from "react";
import { ConcentrationScene, EnglishScene, MathsScene, MemoryScene } from "@/components/illustrations/BlogScenes";
import { tintBg } from "@/content/classes";
import type { BlogPost } from "@/content/blogs";

/*
 * A blog post's scene on its soft tint. Decorative (the title is always next to
 * it). The same view-transition name on the card and the article header lets the
 * art morph into place when a card is opened (BUILD-BRIEF §5).
 */
const scenes = {
  memory: MemoryScene,
  concentration: ConcentrationScene,
  maths: MathsScene,
  english: EnglishScene,
} as const;

export function BlogArt({ post, className = "" }: { post: BlogPost; className?: string }) {
  const Scene = scenes[post.key];
  return (
    <ViewTransition name={`blog-art-${post.key}`} share="blog-morph">
      <span aria-hidden="true" className={`relative block overflow-hidden ${tintBg[post.colour]} ${className}`}>
        <Scene className="absolute inset-0 size-full" />
      </span>
    </ViewTransition>
  );
}
