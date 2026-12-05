import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import Body from "@/content/privacy.mdx";
import { headingId } from "@/lib/heading-id";
import { pageMetadata } from "@/lib/seo";

/*
 * /privacy (SECURITY-PROMPT §4), in the blog article layout: header, sticky
 * "On this page" list, MDX body. DRAFT for the client and their lawyer
 * (BUILD-PROGRESS.md); text in [SQUARE BRACKETS] is waiting for the client.
 */
export const metadata: Metadata = pageMetadata({
  title: "Privacy Notice | Brain Yoga Classes",
  description:
    "How Brain Yoga Classes uses the details parents send through this website, who else handles them, and how to see, correct or delete them.",
  path: "/privacy",
});

/** Must match the "## " headings in src/content/privacy.mdx, in order. */
const privacySections = [
  "Who we are",
  "What we collect",
  "Why we collect it",
  "Where your details go",
  "Analytics and cookies",
  "How long we keep it",
  "Children’s details",
  "Your rights",
  "Contact us",
  "Changes to this notice",
].map((text) => ({ id: headingId(text), text }));

export default function PrivacyPage() {
  return (
    <PageTransition>
      <section className="px-(--gutter) pt-5 pb-14 max-md:pb-10">
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy" }]} />
          <h1 className="m-0 max-w-[900px] text-[56px] leading-[1.06] font-extrabold tracking-[-1.6px] text-balance max-md:text-[42px] max-md:tracking-[-1.2px] max-sm:text-[34px] max-sm:tracking-[-0.8px]">
            Privacy notice
          </h1>
          <p className="mt-[22px] mb-0 max-w-[720px] text-[21px] leading-[1.6] text-[#3E3352] max-sm:text-lg">
            How Brain Yoga Classes uses the details you send us through this website, and the choices you have. In
            short: we use them only to reply to you, and never for ads.
          </p>
        </div>
      </section>

      <section className="px-(--gutter) pb-24 max-md:pb-20">
        <div className="mx-auto grid max-w-site grid-cols-[260px_1fr] items-start gap-16 max-md:grid-cols-1 max-md:gap-10">
          <nav aria-labelledby="toc-h" className="sticky top-6 border-t-2 border-ink pt-4 max-md:static">
            <p id="toc-h" className="mt-0 mb-1.5 text-[15px] font-bold">
              On this page
            </p>
            <ol className="m-0 list-none p-0">
              {privacySections.map((t) => (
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
          </nav>

          <article className="max-w-[720px] min-w-0 text-[19px] leading-[1.75] text-[#2F2440] max-sm:text-lg [&>h2:first-child]:mt-0">
            <Body />
          </article>
        </div>
      </section>
    </PageTransition>
  );
}
