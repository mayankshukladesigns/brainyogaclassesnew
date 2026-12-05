import { Reveal } from "@/components/sections/Reveal";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { doodlesFor, type ClassPage } from "@/content/class-pages";
import { StepArt } from "./StepArt";

/*
 * "How it works, in three steps" on the lavender squared-paper section, with a
 * drawing above each numbered step (coral / lavender / mint beads).
 */
const stepBead = ["bg-coral", "bg-lavender", "bg-mint"] as const;

export function ClassHowItWorks({ page }: { page: ClassPage }) {
  return (
    <Section tone="paper" doodles={doodlesFor(page.key)} labelledBy="how-h" padding="py-24 max-md:py-20">
      <SectionHeading id="how-h" size={56} kicker={page.how.kicker} className="mb-14 max-w-[800px] max-sm:mb-10">
        {page.how.title}
      </SectionHeading>
      <ol className="m-0 grid list-none grid-cols-3 gap-7 p-0 max-md:grid-cols-1 max-md:gap-10">
        {page.steps.map((step, i) => (
          <li key={step.title}>
            <Reveal>
              <StepArt k={page.key} step={i as 0 | 1 | 2} />
            </Reveal>
            <div className="mt-[22px] flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className={`grid size-12 flex-none place-items-center rounded-pill text-[22px] font-extrabold shadow-bead ${stepBead[i]}`}
              >
                {i + 1}
              </span>
              <h3 className="m-0 text-[25px] leading-tight font-bold tracking-[-0.4px] max-sm:text-[22px]">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
            </div>
            <p className="mt-2.5 mb-0 text-[17px] leading-[1.55] text-text">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
