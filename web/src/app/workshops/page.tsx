import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { GhostButton } from "@/components/ui/GhostButton";
import { PillButton } from "@/components/ui/PillButton";
import { WorkshopsInteractive, type WorkshopCard } from "@/components/workshops/WorkshopsInteractive";

/*
 * /workshops, "coming soon" (Workshops.dc.html, WorkshopsStates.dc.html).
 * Content is the live workshops.html. The launch-day states (dates, fee, seats,
 * waitlist) wait for the client's details; nothing is invented here.
 */
const title = "Workshops for Kids | Brain Yoga Classes, Raj Nagar Extension";
const description =
  "Our interactive workshops encourage children to think creatively, solve problems, communicate effectively and develop skills that prepare them for the future.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/workshops" },
  openGraph: { title, description, url: "/workshops" },
};

const cards: readonly WorkshopCard[] = [
  {
    category: "Math & Logic",
    name: "Abacus Speed-Math Champion",
    description:
      "A 5-day bootcamp designed to turn simple numbers into fun games. Kids will learn mental visualization techniques to calculate faster than a calculator.",
    duration: "5 Sessions",
    stub: "bg-lavender",
    art: (
      <svg width="120" height="64" viewBox="0 0 120 64" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="114" height="58" rx="10" stroke="var(--ink)" strokeWidth="4" />
        <path d="M3 22h114M3 42h114" stroke="var(--ink)" strokeWidth="2.5" />
        <g stroke="var(--ink)" strokeWidth="1.5">
          <circle cx="20" cy="22" r="7" fill="var(--coral)" />
          <circle cx="35" cy="22" r="7" fill="var(--coral)" />
          <circle cx="90" cy="22" r="7" fill="#fff" />
          <circle cx="20" cy="42" r="7" fill="var(--butter)" />
          <circle cx="75" cy="42" r="7" fill="#fff" />
          <circle cx="90" cy="42" r="7" fill="#fff" />
        </g>
      </svg>
    ),
  },
  {
    category: "Confidence",
    name: "Speak Up! Public Speaking Camp",
    description:
      "Help your child overcome stage fear and learn the art of clear, expressive articulation. Includes interactive debate games and storytelling rounds.",
    duration: "2 Weeks (Weekends)",
    stub: "bg-butter",
    art: (
      <svg width="64" height="76" viewBox="0 0 24 28" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <rect x="8" y="2" width="8" height="14" rx="4" fill="var(--coral)" />
        <path d="M4 12c0 5 3.6 8 8 8s8-3 8-8M12 20v5M8 26h8" />
      </svg>
    ),
  },
  {
    category: "Arts & Crafts",
    name: "Calligraphy & Creative Lettering",
    description:
      "Unlocking the beauty of written language. Kids will learn the rhythm, strokes, and shapes of modern script writing, transforming their handwriting into art.",
    duration: "4 Sessions",
    stub: "bg-mint",
    art: (
      <svg width="130" height="56" viewBox="0 0 130 56" fill="none" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
        <path d="M6 44c16-34 40-40 44-18 4 18-18 22-8 6 10-16 34-22 50-8 14 12 24 6 32-6" />
      </svg>
    ),
  },
];

const expect = [
  { title: "100% Practical", text: "No heavy theories or boring lectures. Kids learn by doing, creating, and playing.", bg: "bg-coral" },
  {
    title: "Certified Learning",
    text: "Every participant receives a Certificate of Completion to celebrate their growth.",
    bg: "bg-butter",
  },
  {
    title: "Interactive Groups",
    text: "Small batches encourage peer interaction, collaboration, and friendship.",
    bg: "bg-lavender",
  },
  {
    title: "Calm Environment",
    text: "A dedicated screen-free zone focused on deep learning, patience, and concentration.",
    bg: "bg-mint",
  },
] as const;

export default function WorkshopsPage() {
  const intro = (
    <div>
      <span aria-hidden="true" className="inline-block rotate-[-3deg] font-hand text-[26px] text-red-ink">
        Exciting learning ahead
      </span>
      <h1 className="mt-2 mb-0 text-[80px] leading-[1.02] font-extrabold tracking-[-2.6px] text-balance max-md:text-[48px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px]">
        Brain Yoga workshops
      </h1>
      <p className="mt-[22px] mb-0 max-w-[540px] text-lead leading-[1.55] text-text max-sm:text-lg">
        Specially curated short-term programs to spark curiosity, build confidence, and unlock new creative skills in kids.
      </p>
    </div>
  );

  return (
    <PageTransition>
      <div className="px-(--gutter) pt-5">
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Workshops" }]} />
        </div>
      </div>

      <WorkshopsInteractive intro={intro} cards={cards} />

      <section aria-labelledby="expect-h" className="px-(--gutter) py-[104px] max-md:py-20">
        <div className="mx-auto max-w-site">
          <h2
            id="expect-h"
            className="mt-0 mb-10 text-[52px] leading-[1.05] font-extrabold tracking-[-1.5px] text-balance max-md:text-[38px] max-sm:text-[32px] max-sm:tracking-[-0.8px]"
          >
            What to expect in our workshops
          </h2>
          <ul className="m-0 grid list-none grid-cols-4 gap-8 p-0 max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:gap-7">
            {expect.map((e) => (
              <li key={e.title} className="grid content-start gap-2.5">
                <span aria-hidden="true" className={`size-10 rounded-pill shadow-bead ${e.bg}`} />
                <strong className="text-[22px] tracking-[-0.3px]">{e.title}</strong>
                <span className="text-[17px] leading-[1.55] text-text">{e.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-(--gutter) pb-[104px] max-md:pb-20">
        <div className="mx-auto grid max-w-site grid-cols-[1.2fr_1fr] items-center gap-10 rounded-[36px] border-3 border-ink px-[52px] py-12 max-md:grid-cols-1 max-md:p-8 max-sm:rounded-md max-sm:p-6">
          <div>
            <h2 className="m-0 text-[42px] leading-[1.05] font-extrabold tracking-[-1.2px] text-balance max-md:text-[34px] max-sm:text-[30px] max-sm:tracking-[-0.8px]">
              Can’t wait for the workshops?
            </h2>
            <p className="mt-3.5 mb-0 text-lg leading-[1.55] text-text">
              Our regular classes run all year. Abacus, Public Speaking and Calligraphy are open for admission now.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-3 max-md:justify-start">
            <PillButton href="/programs">See all classes</PillButton>
            <GhostButton href="/contact#book-demo">Book a free demo</GhostButton>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
