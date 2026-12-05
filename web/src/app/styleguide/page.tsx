import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { NotebookChecklist } from "@/components/sections/NotebookChecklist";
import { RelatedClassCard } from "@/components/sections/RelatedClassCard";
import { Review } from "@/components/sections/Review";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { TicketStrip } from "@/components/sections/TicketStrip";
import { Accordion } from "@/components/ui/Accordion";
import { Bead } from "@/components/ui/Bead";
import { GhostButton } from "@/components/ui/GhostButton";
import { Hand } from "@/components/ui/Hand";
import { PillButton } from "@/components/ui/PillButton";
import { site } from "@/content/site";

/*
 * Internal component sheet. Exists only in builds made with STYLEGUIDE=1
 * (local checks, previews); every other build serves a 404 here.
 * All sample text is real copy from the designs / live site. No fees shown.
 */
export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const faqs = [
  { q: "Is there a free demo class?", a: "Yes, one demo class is available for all programs." },
  { q: "In which language are classes taught?", a: "Classes are taught in simple Hindi and English for easy understanding." },
  {
    q: "Can my child join more than one course?",
    a: "Yes, students can join multiple classes like tuition, abacus or handwriting together.",
  },
];

function Label({ children }: { children: string }) {
  return <p className="mt-14 mb-4 text-small font-semibold text-muted first:mt-0">{children}</p>;
}

export default function Styleguide() {
  if (process.env.STYLEGUIDE !== "1") notFound();

  return (
    <PageTransition>
      <Section padding="pt-5 pb-(--section-y)">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: "Styleguide" }]} />
        <SectionHeading as="h1" size={56} kicker="Internal component sheet">
          Brain Yoga components
        </SectionHeading>

        <Label>Buttons</Label>
        <div className="flex flex-wrap items-center gap-3">
          <PillButton href="/contact#book-demo">Book a free demo</PillButton>
          <PillButton href="/programs" size="md">
            Explore all 10 classes
          </PillButton>
          <PillButton href="/contact#book-demo" size="sm">
            Book a free demo
          </PillButton>
          <PillButton href="/contact#book-demo" tone="coral">
            Book my free demo
          </PillButton>
          <PillButton href="/daycare" tone="mint">
            See daycare
          </PillButton>
          <GhostButton href={site.whatsappHref}>Ask on WhatsApp</GhostButton>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 rounded-lg bg-ink p-6">
          <PillButton href="/contact#book-demo" tone="coral">
            Book my free demo
          </PillButton>
          <GhostButton href={site.whatsappHref} light>
            Ask on WhatsApp
          </GhostButton>
        </div>

        <Label>Beads and handwriting</Label>
        <div className="flex flex-wrap items-center gap-3">
          <Bead colour="coral" />
          <Bead colour="lavender" />
          <Bead colour="butter" />
          <Bead colour="mint" />
          <Bead colour="sky" />
          <Bead colour="peach" />
          <Hand className="ml-4 text-[26px] text-red-ink">the first class is free!</Hand>
          <Hand className="text-[24px] text-ink" rotate={3}>
            we do not rush
          </Hand>
        </div>

        <Label>Ticket strip</Label>
        <TicketStrip
          items={[
            { label: "Classes", value: "I to X" },
            { label: "Subjects", value: "All major subjects" },
            { label: "Batch", value: "1 teacher : 5 kids" },
            { label: "Batch timings", value: "[TIMINGS TO CONFIRM]" },
          ]}
        />

        <Label>Review</Label>
        <div className="grid grid-cols-2 gap-10 max-md:grid-cols-1">
          <Review
            quote="My son joined only for Abacus, but we saw such good improvement in focus that later we enrolled him in Vedic Maths also. The difference is clearly visible."
            name="Priti Malhotra"
            role="Abacus and Vedic Maths parent"
          />
          <Review
            quote="Hindi was always difficult for my daughter because of matra and spelling. With Sumaan ma’am’s help, she is now reading and writing much better and even speaks more fluently."
            name="Kavita Sharma"
            role="Parent, Hindi"
            initials="KS"
            colour="coral"
          />
        </div>

        <Label>Notebook checklist</Label>
        <div className="max-w-[540px]">
          <NotebookChecklist
            items={[
              "Loses marks because of slow calculations",
              "Finds maths methods long and confusing",
              "Is preparing for exams like UPSC, CSAT, SSC, Banking or NDA",
            ]}
          />
        </div>
      </Section>

      <Section tone="paper" doodles="maths" padding="py-24">
        <SectionHeading size={56} kicker="How Vedic Maths works, in three steps">
          From long steps to quick answers
        </SectionHeading>
        <p className="mt-6 max-w-[60ch] text-lead text-text">
          Paper section: faint squared grid at the edges, doodles in the margins (hidden under 1240px).
        </p>
      </Section>

      <Section innerClassName="grid grid-cols-[1.2fr_1fr] gap-16 max-md:grid-cols-1">
        <div>
          <SectionHeading size={44} className="mb-6">
            Questions parents ask
          </SectionHeading>
          <Accordion items={faqs} />
        </div>
        <div>
          <h2 className="mb-6 text-[30px] font-extrabold tracking-[-0.8px]">Related classes</h2>
          <div className="grid gap-3.5">
            <RelatedClassCard k="abacus" />
            <RelatedClassCard k="tuition" />
            <RelatedClassCard k="hindi" />
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
