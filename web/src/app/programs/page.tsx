import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { programArt } from "@/components/programs/ProgramArt";
import { ProgramsExplorer } from "@/components/programs/ProgramsExplorer";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { PillButton } from "@/components/ui/PillButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { programFaqs, programsMeta } from "@/content/programs";
import { site } from "@/content/site";
import { faqLd, pageMetadata } from "@/lib/seo";

/*
 * /programs (Programs.dc.html): all 10 classes grouped in three, with the age
 * finder. NO PRICES here — they appear only on the 10 class pages.
 */
export const metadata: Metadata = pageMetadata({ title: programsMeta.title, description: programsMeta.description, path: "/programs" });

export default function ProgramsPage() {
  return (
    <PageTransition>
      <section className="px-(--gutter) pt-5">
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Programs" }]} />
          <div className="grid grid-cols-[1.4fr_1fr] items-end gap-14 max-md:grid-cols-1 max-md:gap-6">
            <h1 className="m-0 text-[84px] leading-[1.02] font-extrabold tracking-[-2.6px] text-balance max-lg:text-[68px] max-md:text-[48px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px]">
              Find the right class for your child
            </h1>
            <p className="mt-0 mb-2.5 text-[19px] leading-[1.55] text-text max-sm:text-lg">{programsMeta.lede}</p>
          </div>
        </div>
      </section>

      <ProgramsExplorer art={programArt} />

      {/* Daycare */}
      <section className="px-(--gutter) pt-20 max-sm:pt-14">
        <div className="mx-auto grid max-w-site grid-cols-[auto_1fr_auto] items-center gap-x-9 gap-y-5 rounded-lg bg-mint-tint px-9 py-[30px] max-md:grid-cols-[auto_1fr] max-sm:grid-cols-1 max-sm:px-[22px]">
          <svg width="84" height="84" viewBox="0 0 84 84" fill="none" aria-hidden="true">
            <circle cx="42" cy="42" r="38" fill="var(--mint)" stroke="var(--ink)" strokeWidth="3" />
            <path d="M22 46l20-18 20 18v18H22z" fill="#fff" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
            <rect x="36" y="50" width="12" height="14" fill="var(--butter)" stroke="var(--ink)" strokeWidth="2.5" />
          </svg>
          <div>
            <h2 className="m-0 text-[30px] leading-tight font-extrabold tracking-[-0.7px] max-sm:text-[26px]">
              After school, there’s daycare too
            </h2>
            <p className="mt-2 mb-0 max-w-[600px] text-[17px] leading-[1.55] text-[#2F4A3E]">
              Daycare is available daily, with study time, meals, rest and proper care. We also help with regular school
              homework.
            </p>
          </div>
          <Link
            href="/daycare"
            className="inline-flex min-h-(--tap) items-center justify-center rounded-pill border-2 border-ink bg-white px-[22px] py-[11px] text-base font-semibold whitespace-nowrap no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 max-md:col-span-full max-md:justify-self-start"
          >
            About daycare
          </Link>
        </div>
      </section>

      {/* Not sure */}
      <section className="px-(--gutter) pt-20 max-sm:pt-14">
        <div className="relative mx-auto grid max-w-site grid-cols-[1.3fr_1fr] items-center gap-10 overflow-hidden rounded-xl bg-ink px-[60px] py-14 text-white max-md:grid-cols-1 max-md:p-7 max-sm:p-[22px]">
          <span aria-hidden="true" className="absolute -top-10 -right-10 size-[180px] rounded-pill bg-coral shadow-[inset_-14px_-14px_0_rgba(42,23,68,.16)]" />
          <span aria-hidden="true" className="absolute right-[120px] -bottom-[30px] size-[90px] rounded-pill bg-butter shadow-[inset_-8px_-8px_0_rgba(42,23,68,.16)] max-md:hidden" />
          <div className="relative">
            <h2 className="m-0 text-[50px] leading-[1.05] font-extrabold tracking-[-1.4px] text-balance max-md:pr-20 max-md:text-[38px] max-sm:text-[32px] max-sm:tracking-[-0.8px]">
              Not sure which class fits?
            </h2>
            <p className="mt-4 mb-0 max-w-[520px] text-[19px] leading-[1.55] text-on-dark max-sm:text-lg">
              Tell us your child’s age and what you’d like to improve. We’ll suggest a class, and the first demo class is free.
            </p>
            <span aria-hidden="true" className="mt-4 inline-block rotate-[-2deg] font-hand text-[22px] text-butter">
              many children take two classes together
            </span>
          </div>
          <div className="relative grid justify-items-start gap-3">
            <PillButton href="/admissions" tone="coral">
              Get a class suggestion
            </PillButton>
            <a
              href={site.whatsappHref}
              className="inline-flex min-h-(--tap) items-center rounded-pill border-2 border-white px-6 py-[13px] text-[17px] font-semibold text-white no-underline transition-[translate,background-color] duration-200 ease-soft hover:-translate-y-0.5 hover:bg-white/10 hover:text-white motion-reduce:hover:translate-y-0"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="px-(--gutter) py-(--section-y) max-md:py-20">
        <div className="mx-auto grid max-w-site grid-cols-[1fr_1.5fr] items-start gap-14 max-md:grid-cols-1 max-md:gap-8">
          <div>
            <SectionHeading id="faq-h" size={52}>
              Questions about our classes
            </SectionHeading>
            <p className="mt-4 mb-0 text-lg leading-[1.55] text-text">
              Fees, timings and batch details are on each class’s own page.
            </p>
          </div>
          <Accordion items={programFaqs} />
          <JsonLd data={faqLd(programFaqs)} />
        </div>
      </section>
    </PageTransition>
  );
}
