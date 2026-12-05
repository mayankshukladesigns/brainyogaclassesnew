import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { DemoBlock } from "@/components/class-page/DemoBlock";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { Review } from "@/components/sections/Review";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { GhostButton } from "@/components/ui/GhostButton";
import { PillButton } from "@/components/ui/PillButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { beadBg } from "@/content/classes";
import {
  daycareFacts,
  daycareFaqs,
  daycareMeta,
  daycareReview,
  daycareTiles,
  type DaycareTile,
} from "@/content/daycare";
import { photos } from "@/content/images";
import { site } from "@/content/site";
import { faqLd, pageMetadata } from "@/lib/seo";

/*
 * /daycare (Daycare.dc.html, generators/daycare.py). NO PRICES: timings, age
 * groups and fees are given on a call or WhatsApp. The visit form is at #book.
 */
export const metadata: Metadata = pageMetadata({ title: daycareMeta.title, description: daycareMeta.description, path: "/daycare" });

const iconProps = {
  width: 64,
  height: 64,
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "var(--ink)",
  strokeWidth: 2.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const tileIcon: Record<DaycareTile["key"], ReactNode> = {
  study: (
    <svg {...iconProps}>
      <path d="M6 10h14a4 4 0 0 1 4 4v26a4 4 0 0 0-4-4H6zM42 10H28a4 4 0 0 0-4 4v26a4 4 0 0 1 4-4h14z" fill="#fff" />
    </svg>
  ),
  meals: (
    <svg {...iconProps}>
      <rect x="6" y="16" width="36" height="24" rx="6" fill="#fff" />
      <path d="M6 26h36M16 16v-4h16v4" />
      <circle cx="16" cy="33" r="3" fill="var(--mint)" />
      <circle cx="26" cy="33" r="3" fill="var(--coral)" />
    </svg>
  ),
  rest: (
    <svg {...iconProps}>
      <path d="M30 8a16 16 0 1 0 10 26A14 14 0 0 1 30 8z" fill="#fff" />
      <path d="M34 12h6l-6 7h6" />
    </svg>
  ),
  activities: (
    <svg {...iconProps}>
      <circle cx="24" cy="24" r="16" fill="#fff" />
      <path d="M8 24h32M24 8c6 5 6 27 0 32M24 8c-6 5-6 27 0 32" />
    </svg>
  ),
  class: (
    <svg {...iconProps}>
      <rect x="8" y="8" width="32" height="32" rx="10" fill="#fff" />
      <path d="M24 16v16M16 24h16" strokeWidth="3.2" />
    </svg>
  ),
};

export default function DaycarePage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="px-(--gutter) pt-5 pb-20 max-sm:pb-14">
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Daycare" }]} />
          <div className="grid grid-cols-[1.2fr_1fr] items-center gap-14 max-md:grid-cols-1 max-md:gap-12">
            <div>
              <span className="inline-flex items-center gap-2.5 text-base font-semibold">
                <span aria-hidden="true" className="size-4 rounded-pill bg-mint shadow-[inset_-3px_-3px_0_rgba(42,23,68,.15)]" />
                For working parents
              </span>
              <h1 className="mt-4 text-[76px] leading-[1.02] font-extrabold tracking-[-2.4px] text-balance max-md:text-[48px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px]">
                Daycare in Raj Nagar Extension, after school
              </h1>
              <p className="mt-[22px] mb-0 max-w-[540px] text-lead leading-[1.55] text-text max-sm:text-lg">
                A safe, caring space after school, with study time, meals and rest. Screen-free, with homework support, at our
                centre in River Heights Society.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PillButton href="#book">Book a visit</PillButton>
                <GhostButton href={site.whatsappHref}>Ask about timings</GhostButton>
              </div>
            </div>
            <div className="relative w-full max-w-[440px] justify-self-center">
              <div className="aspect-[4/4.4] overflow-hidden rounded-[36px_36px_220px_220px] border-[6px] border-mint">
                <Image
                  src={photos.daycare.src}
                  width={photos.daycare.width}
                  height={photos.daycare.height}
                  alt={photos.daycare.alt}
                  sizes="(max-width: 899px) 90vw, 440px"
                  loading="eager"
                  fetchPriority="high"
                  className="size-full object-cover object-[60%_50%]"
                />
              </div>
              <div className="absolute top-10 -right-7 rotate-[4deg] rounded-[6px] bg-butter px-[18px] pt-2.5 pb-3 shadow-[0_14px_30px_-18px_rgba(42,23,68,.5)] max-md:-right-2.5">
                <span className="block font-hand text-[25px] leading-[1.1] font-bold max-sm:text-[22px]">Homework? Done.</span>
                <span className="block font-hand text-[19px] leading-[1.2] max-sm:text-[17px]">Snacks? Healthy.</span>
              </div>
            </div>
          </div>

          <ul className="mt-14 mb-0 grid list-none grid-cols-4 overflow-hidden rounded-md border-3 border-ink p-0 max-md:grid-cols-2 max-sm:mt-10 max-sm:grid-cols-1">
            {daycareFacts.map((fact, i) => {
              const last = i === daycareFacts.length - 1;
              return (
                <li
                  key={fact}
                  className={[
                    "border-dashed border-dash px-[26px] py-[22px] text-[21px] font-bold max-sm:text-xl",
                    last ? "bg-mint-tint" : "border-r-2",
                    i % 2 === 1 ? "max-md:border-r-0" : "",
                    i < 2 ? "max-md:border-b-2" : "",
                    "max-sm:border-r-0",
                    last ? "" : "max-sm:border-b-2",
                  ].join(" ")}
                >
                  {fact}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* For working parents */}
      <section className="px-(--gutter) pt-6 pb-24 max-md:pb-20">
        <div className="mx-auto grid max-w-site grid-cols-[1fr_1.15fr] items-start gap-16 max-md:grid-cols-1 max-md:gap-6">
          <SectionHeading size={52}>Daycare for working parents</SectionHeading>
          <div className="text-xl leading-[1.65] text-[#3E3352] max-sm:text-lg">
            <p className="mt-0 mb-[18px]">
              Brain Yoga’s daycare gives children a safe, caring place to spend the day after school. Daycare is available
              daily, with study time, meals, rest and proper care.
            </p>
            <p className="m-0">
              Even at the daycare level, children are guided to develop healthy habits, interact with others, and stay engaged
              in activities that keep their minds and bodies active.
            </p>
          </div>
        </div>
      </section>

      {/* What's included */}
      <Section tone="paper" doodles="words" labelledBy="inc-h" padding="py-24 max-md:py-20">
        <SectionHeading id="inc-h" size={52} className="mb-10">
          What’s included
        </SectionHeading>
        <ul className="m-0 grid list-none grid-cols-5 gap-[18px] p-0 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {daycareTiles.map((tile) => (
            <li key={tile.key} className="grid content-start gap-3.5 rounded-md bg-white p-[26px]">
              <span aria-hidden="true" className={`grid size-[84px] place-items-center rounded-[24px] ${beadBg[tile.colour]}`}>
                {tileIcon[tile.key]}
              </span>
              <strong className="text-[23px] leading-tight tracking-[-0.4px]">{tile.title}</strong>
              <span className="-mt-2 text-[16.5px] leading-normal text-text">{tile.text}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Parent + timings */}
      <section className="px-(--gutter) py-(--section-y) max-md:py-20">
        <div className="mx-auto grid max-w-site grid-cols-[1.1fr_1fr] items-center gap-12 max-md:grid-cols-1">
          <Review
            quote={daycareReview.quote}
            name={daycareReview.name}
            role={daycareReview.role}
            initials={daycareReview.initials}
            initialsColour="butter"
            colour="mint"
          />
          <div className="rounded-lg border-3 border-ink px-9 py-[34px] max-sm:px-[22px] max-sm:py-6">
            <h2 className="mb-3 text-[34px] font-extrabold tracking-[-1px] max-sm:text-[28px]">Timings and fees</h2>
            <p className="mt-0 mb-6 text-lg leading-[1.6] text-text">
              Call or WhatsApp us for current daycare timings, age groups and fees, or book a visit to see the space for
              yourself.
            </p>
            <div className="grid gap-2.5">
              <a
                href={site.phoneHref}
                className="flex min-h-(--tap) items-center gap-3 rounded-pill bg-ink px-5 py-3.5 text-[17px] font-semibold text-white no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-white motion-reduce:hover:translate-y-0"
              >
                <PhoneIcon size={20} /> Call {site.phoneDisplay}
              </a>
              <a
                href={site.whatsappHref}
                className="flex min-h-(--tap) items-center gap-3 rounded-pill bg-whatsapp px-5 py-3.5 text-[17px] font-semibold text-white no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-white motion-reduce:hover:translate-y-0"
              >
                <WhatsAppIcon size={20} /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <DemoBlock
        heading="Book a visit to our daycare"
        program="daycare"
        programName="Daycare"
        colour="mint"
        note="See the space first"
        secondStep="You see the daycare space"
        submitLabel="Book my visit"
        sentHeading="Visit request received!"
      />

      {/* FAQ */}
      <section className="px-(--gutter) pb-(--section-y) max-md:pb-20">
        <div className="mx-auto grid max-w-site grid-cols-[1fr_1.5fr] items-start gap-14 max-md:grid-cols-1 max-md:gap-8">
          <div>
            <SectionHeading size={48}>Daycare questions</SectionHeading>
            <p className="mt-4 mb-0 text-lg leading-[1.55] text-text">
              Anything else?{" "}
              <a href={site.whatsappHref} className="font-semibold">
                WhatsApp us
              </a>{" "}
              and we’ll reply.
            </p>
          </div>
          <Accordion items={daycareFaqs} />
          <JsonLd data={faqLd(daycareFaqs)} />
        </div>
      </section>
    </PageTransition>
  );
}
