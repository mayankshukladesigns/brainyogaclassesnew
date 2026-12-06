import type { Metadata } from "next";
import Link from "next/link";
import { BlogArt } from "@/components/blog/BlogArt";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { Section } from "@/components/sections/Section";
import { GhostButton } from "@/components/ui/GhostButton";
import { PillButton } from "@/components/ui/PillButton";
import { blogPosts, blogsMeta, formatPostDate } from "@/content/blogs";
import { pageMetadata } from "@/lib/seo";

/*
 * /blogs (Blogs.dc.html): the first article featured, the other three as cards,
 * and a closing "free demo" panel.
 */
export const metadata: Metadata = pageMetadata({ title: blogsMeta.title, description: blogsMeta.description, path: "/blogs" });

const readLink = "justify-self-start border-b-3 border-coral pb-0.5 font-bold";
const cardHover =
  "text-ink no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-ink motion-reduce:hover:translate-y-0";

export default function BlogsPage() {
  const [first, ...rest] = blogPosts;
  return (
    <PageTransition>
      <section className="px-(--gutter) pt-5 pb-12">
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blogs" }]} />
          <h1 className="m-0 max-w-[900px] text-[80px] leading-[1.02] font-extrabold tracking-[-2.6px] max-md:text-[48px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px]">
            Our blogs
          </h1>
          <p className="mt-5 mb-0 max-w-[620px] text-lead leading-[1.55] text-text max-sm:text-lg">
            Insights, tips, and guides for your child’s complete brain development: practical help for the everyday
            struggles parents see at home.
          </p>
        </div>
      </section>

      <section className="px-(--gutter) pt-2 pb-14">
        <div className="mx-auto max-w-site">
          <Link
            href={`/${first.slug}`}
            className={`grid grid-cols-2 overflow-hidden rounded-[36px] border-3 border-ink bg-white max-md:grid-cols-1 max-sm:rounded-lg ${cardHover}`}
          >
            <BlogArt
              post={first}
              className="min-h-[380px] border-r-3 border-ink max-md:min-h-[260px] max-md:border-r-0 max-md:border-b-3"
            />
            <span className="grid content-center gap-3.5 px-11 pt-11 pb-10 max-md:p-7 max-sm:p-6">
              <span className="text-base text-muted">
                <time dateTime={first.published}>{formatPostDate(first.published)}</time> · {first.readMinutes} min read
              </span>
              <strong className="text-[40px] leading-[1.08] tracking-[-1px] max-md:text-[32px] max-sm:text-[28px]">
                {first.card}
              </strong>
              <span className="text-lg leading-[1.6] text-text">{first.excerpt}</span>
              <span className={`mt-2 text-[17px] ${readLink}`}>Read article</span>
            </span>
          </Link>
        </div>
      </section>

      <Section tone="paper" doodles="words" labelledBy="more-h" padding="pt-20 pb-[104px] max-md:py-20">
        <h2
          id="more-h"
          className="mt-0 mb-7 text-[40px] font-extrabold tracking-[-1px] max-md:text-[34px] max-sm:text-[30px] max-sm:tracking-[-0.8px]"
        >
          More for parents
        </h2>
        <ul className="m-0 grid list-none grid-cols-3 gap-5 p-0 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {rest.map((o) => (
            <li key={o.key}>
              <Link
                href={`/${o.slug}`}
                className={`grid h-full grid-rows-[240px_auto] overflow-hidden rounded-lg bg-white max-sm:grid-rows-[200px_auto] ${cardHover}`}
              >
                <BlogArt post={o} className="h-full" />
                <span className="grid content-start gap-2.5 px-[26px] pt-6 pb-7 max-sm:px-5">
                  <span className="text-[15px] text-muted">
                    <time dateTime={o.published}>{formatPostDate(o.published)}</time> · {o.readMinutes} min read
                  </span>
                  <strong className="text-[25px] leading-[1.15] tracking-[-0.5px]">{o.card}</strong>
                  <span className="text-[16.5px] leading-[1.55] text-text">{o.excerpt}</span>
                  <span className={`mt-1 text-base ${readLink}`}>Read article</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section className="px-(--gutter) py-24 max-md:py-20">
        <div className="mx-auto grid max-w-site grid-cols-[1.2fr_1fr] items-center gap-10 rounded-[36px] border-3 border-ink px-[52px] py-12 max-md:grid-cols-1 max-md:p-8 max-sm:rounded-md max-sm:p-6">
          <div>
            <h2 className="m-0 text-[42px] leading-[1.05] font-extrabold tracking-[-1.2px] text-balance max-md:text-[34px] max-sm:text-[30px] max-sm:tracking-[-0.8px]">
              Reading is a start. A class shows you more.
            </h2>
            <p className="mt-3.5 mb-0 text-lg leading-[1.55] text-text">
              Bring your child for a free demo class and see how they learn.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-3 max-md:justify-start">
            <PillButton href="/contact#book-demo">Book a free demo</PillButton>
            <GhostButton href="/programs">See all classes</GhostButton>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
