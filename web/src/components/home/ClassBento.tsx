import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";
import { BigAbacus } from "@/components/illustrations/BigAbacus";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { PillButton } from "@/components/ui/PillButton";
import { getClass, type ClassKey } from "@/content/classes";

/*
 * "Core classes" bento (Main.dc.html): Abacus large, then Vedic Maths,
 * Handwriting, Spoken English and a card listing the six other classes.
 * No prices on the homepage.
 */
const href = (k: ClassKey) => `/${getClass(k).slug}`;

function AgeChip({ children, large = false }: { children: string; large?: boolean }) {
  return (
    <span
      className={`rounded-pill bg-white font-semibold ${large ? "px-4 py-2 text-[15px]" : "px-3.5 py-1.5 text-sm"}`}
    >
      {children}
    </span>
  );
}

type SmallCardProps = {
  k: ClassKey;
  title: string;
  text: string;
  age: string;
  art: ReactNode;
  className: string;
};

function SmallCard({ k, title, text, age, art, className }: SmallCardProps) {
  return (
    <article className={`flex flex-col gap-3.5 rounded-md p-7 max-sm:p-[22px] ${className}`}>
      {art}
      <h3 className="text-[28px] font-extrabold tracking-[-0.5px] max-sm:text-[26px]">{title}</h3>
      <p className="m-0 text-[16.5px] leading-normal">{text}</p>
      <div className="mt-auto flex items-center justify-between">
        <AgeChip>{age}</AgeChip>
        <Link
          href={href(k)}
          aria-label={`See the ${title} class`}
          className="group grid size-11 place-items-center rounded-pill border-2 border-ink text-ink transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-ink motion-reduce:hover:translate-y-0"
        >
          <span className="transition-transform duration-200 ease-soft group-hover:rotate-45">
            <ArrowUpRight size={16} />
          </span>
        </Link>
      </div>
    </article>
  );
}

const moreClasses = [
  "Hindi",
  "Tuition, Class I to X",
  "Public Speaking",
  "Personality Development",
  "Art & Craft",
  "Calligraphy",
] as const;

export function ClassBento() {
  return (
    <Section id="programs" tone="paper" doodles="maths" padding="py-24 max-md:py-20" labelledBy="classes-h">
      <SectionHeading id="classes-h" size={56} className="max-w-[820px]">
        From “maths is boring” to “one more sum, please”
      </SectionHeading>
      <p className="mt-[18px] mb-10 max-w-[620px] text-[19px] leading-[1.55] text-text max-sm:text-lg">
        Abacus, Vedic Maths, handwriting and spoken English classes in Raj Nagar Extension, for the everyday struggles
        parents see at home.
      </p>

      <div className="grid grid-cols-12 gap-4 max-md:grid-cols-1">
        <article className="col-span-7 row-span-2 flex flex-col gap-5 rounded-[36px] bg-lavender p-9 max-md:col-span-1 max-md:row-span-1 max-md:p-7 max-sm:p-[22px]">
          <BigAbacus className="h-auto w-full max-w-[420px] self-center" />
          <div>
            <h3 className="text-[40px] font-extrabold tracking-[-1px] max-sm:text-[32px]">Abacus classes</h3>
            <p className="mt-2 mb-0 max-w-[520px] text-[19px] leading-normal max-sm:text-lg">
              For the child who still counts on fingers or gets nervous with maths. Beads first, then sums in the head.
            </p>
          </div>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
            <AgeChip large>Ages 4 to 10</AgeChip>
            <PillButton href={href("abacus")} size="md">
              See the Abacus class
            </PillButton>
          </div>
        </article>

        <SmallCard
          k="vedic"
          title="Vedic Maths"
          text="For older children who want speed and accuracy in school exams and competitive tests."
          age="Ages 12+"
          className="col-span-5 bg-butter max-md:col-span-1"
          art={
            <div aria-hidden="true" className="font-hand text-[40px] leading-[1.1] font-bold">
              98 × 97
              <br />= 9506 <span className="text-[#2E8A62]">✓</span>
            </div>
          }
        />

        <SmallCard
          k="handwriting"
          title="Handwriting"
          text="For the child whose notebook keeps coming back with “improve your handwriting” in red."
          age="Ages 5+"
          className="col-span-5 bg-mint max-md:col-span-1"
          art={
            <div aria-hidden="true" className="relative h-[84px] overflow-hidden rounded-[10px] bg-white">
              <span className="absolute inset-x-0 top-3.5 h-0.5 bg-margin-red" />
              <span className="absolute inset-x-0 top-[34px] h-px bg-sky" />
              <span className="absolute inset-x-0 top-[54px] h-px bg-sky" />
              <span className="absolute inset-x-0 top-[70px] h-0.5 bg-margin-red" />
              <span className="absolute top-1 left-[18px] font-hand text-[52px] leading-none whitespace-nowrap">
                Aa Bb Cc
              </span>
            </div>
          }
        />

        <SmallCard
          k="english"
          title="Spoken English"
          text="For the child who understands English but hesitates to speak it in class."
          age="Ages 6+"
          className="col-span-5 bg-coral max-md:col-span-1"
          art={
            <div
              aria-hidden="true"
              className="relative self-start rounded-[22px_22px_22px_4px] bg-white px-[18px] py-3 font-hand text-[28px] leading-[1.2] max-sm:text-2xl"
            >
              Ma’am, may I answer?
            </div>
          }
        />

        <div className="col-span-7 flex flex-col gap-[18px] rounded-md border-3 border-ink bg-white px-8 py-7 max-md:col-span-1 max-sm:p-[22px]">
          <h3 className="text-[28px] font-extrabold tracking-[-0.5px] max-sm:text-[26px]">Six more classes to explore</h3>
          <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {moreClasses.map((name) => (
              <li key={name} className="rounded-pill border-[1.5px] border-dash px-4 py-2 text-base font-medium">
                {name}
              </li>
            ))}
          </ul>
          <PillButton href="/programs" size="md" className="mt-auto self-start">
            Explore all 10 classes
          </PillButton>
        </div>
      </div>
    </Section>
  );
}
