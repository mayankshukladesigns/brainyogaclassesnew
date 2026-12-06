import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { Section } from "@/components/sections/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedClassCard } from "@/components/sections/RelatedClassCard";
import { GhostButton } from "@/components/ui/GhostButton";
import { PillButton } from "@/components/ui/PillButton";
import { blogPosts, formatPostDate, type BlogPost } from "@/content/blogs";
import { tintBg } from "@/content/classes";
import { site } from "@/content/site";
import { articleLd } from "@/lib/seo";
import { BlogArt } from "./BlogArt";

/*
 * One blog article (BlogMemory.dc.html and the three others, generators/blogs.py):
 * header with read time, h1, opening paragraph and the scene; body with a sticky
 * "In this article" list; "Classes that train exactly this"; a demo panel; and
 * the other three articles.
 */
const underlined = "border-b-3 border-coral pb-0.5 font-bold text-ink no-underline hover:text-ink";

export function ArticleLayout({ post, children }: { post: BlogPost; children: ReactNode }) {
  const others = blogPosts.filter((p) => p.key !== post.key);
  return (
    <PageTransition>
      <section className="px-(--gutter) pt-5 pb-14 max-md:pb-10">
        <div className="mx-auto max-w-site">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Blogs", href: "/blogs" }, { label: post.card }]}
          />
          <div className="grid grid-cols-[1.5fr_1fr] items-center gap-12 max-md:grid-cols-1 max-md:gap-8">
            <div>
              <p className="mt-0 mb-3.5 text-base text-muted">
                <time dateTime={post.published}>{formatPostDate(post.published)}</time> · {post.readMinutes} min read
              </p>
              <h1 className="m-0 text-[56px] leading-[1.06] font-extrabold tracking-[-1.6px] text-balance max-md:text-[42px] max-md:tracking-[-1.2px] max-sm:text-[34px] max-sm:tracking-[-0.8px]">
                {post.h1}
              </h1>
              <p className="mt-[22px] mb-0 max-w-[640px] text-[21px] leading-[1.6] text-[#3E3352] max-sm:text-lg">
                {post.lede}
              </p>
            </div>
            <BlogArt
              post={post}
              className="aspect-square rounded-[40px] border-3 border-ink max-md:mx-auto max-md:w-full max-md:max-w-[420px] max-sm:rounded-lg"
            />
          </div>
        </div>
      </section>

      <section className="px-(--gutter) pb-24 max-md:pb-20">
        <div className="mx-auto grid max-w-site grid-cols-[260px_1fr] items-start gap-16 max-md:grid-cols-1 max-md:gap-10">
          <nav
            aria-labelledby="toc-h"
            className="sticky top-6 border-t-2 border-ink pt-4 max-md:static"
          >
            <p id="toc-h" className="mt-0 mb-1.5 text-[15px] font-bold">
              In this article
            </p>
            <ol className="m-0 list-none p-0">
              {post.toc.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="block py-2 text-[15.5px] leading-[1.4] text-text no-underline hover:text-ink hover:underline"
                  >
                    {t.text}
                  </a>
                </li>
              ))}
            </ol>
            <Link
              href="/contact#book-demo"
              className="mt-[22px] inline-flex min-h-(--tap) items-center rounded-pill bg-ink px-[18px] py-3 text-[15px] font-semibold text-white no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-white motion-reduce:hover:translate-y-0"
            >
              Book a free demo
            </Link>
          </nav>

          <article className="max-w-[720px] min-w-0 text-[19px] leading-[1.75] text-[#2F2440] max-sm:text-lg">
            {children}
            <aside
              aria-labelledby="try-h"
              className={`mt-10 rounded-md px-8 py-[30px] max-sm:px-5 max-sm:py-6 ${tintBg[post.colour]}`}
            >
              <p aria-hidden="true" className="mt-0 mb-1.5 font-hand text-2xl leading-snug text-red-ink">
                try this at Brain Yoga
              </p>
              <h2 id="try-h" className="mt-0 mb-[18px] text-[22px] leading-[1.3] font-extrabold tracking-[-0.4px] text-ink">
                Classes that train exactly this
              </h2>
              <div className="grid gap-3">
                {post.related.map((k) => (
                  <RelatedClassCard key={k} k={k} />
                ))}
              </div>
            </aside>
          </article>
        </div>
      </section>

      <section className="px-(--gutter) pb-24 max-md:pb-20">
        <div className="mx-auto grid max-w-site grid-cols-[1.3fr_1fr] items-center gap-8 rounded-xl bg-ink px-14 py-[52px] text-white max-md:grid-cols-1 max-md:p-8 max-sm:p-6">
          <div>
            <h2 className="m-0 text-[44px] leading-[1.05] font-extrabold tracking-[-1.2px] text-balance max-md:text-[36px] max-sm:text-[30px] max-sm:tracking-[-0.8px]">
              Want to see the difference in your child?
            </h2>
            <p className="mt-3.5 mb-0 text-lg text-on-dark">Book a free demo class at our Raj Nagar Extension centre.</p>
          </div>
          <div className="flex flex-wrap justify-end gap-3 max-md:justify-start">
            <PillButton href="/contact#book-demo" tone="coral">
              Book a free demo
            </PillButton>
            <GhostButton href={site.whatsappHref} light>
              WhatsApp us
            </GhostButton>
          </div>
        </div>
      </section>

      <Section tone="paper" doodles="words" labelledBy="more-h" padding="pt-[88px] pb-[104px] max-md:py-20">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <h2
            id="more-h"
            className="m-0 text-[44px] font-extrabold tracking-[-1.2px] max-md:text-[36px] max-sm:text-[30px] max-sm:tracking-[-0.8px]"
          >
            More articles
          </h2>
          <Link href="/blogs" className={`text-[17px] ${underlined}`}>
            All articles
          </Link>
        </div>
        <ul className="m-0 grid list-none grid-cols-3 gap-[18px] p-0 max-lg:grid-cols-1">
          {others.map((o) => (
            <li key={o.key}>
              <Link
                href={`/${o.slug}`}
                className="grid h-full grid-cols-[104px_1fr] items-center gap-[18px] rounded-[24px] bg-white p-3.5 text-ink no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-ink motion-reduce:hover:translate-y-0"
              >
                <BlogArt post={o} className="h-[88px] rounded-[16px]" />
                <span>
                  <strong className="block text-[19px] leading-[1.25] tracking-[-0.3px]">{o.card}</strong>
                  <span className="text-[14.5px] text-muted">{o.readMinutes} min read</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <JsonLd data={articleLd({ headline: post.h1, description: post.excerpt, path: `/${post.slug}`, published: post.published })} />
    </PageTransition>
  );
}
