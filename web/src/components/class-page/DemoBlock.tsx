import type { ReactNode } from "react";
import { ClassDemoForm } from "@/components/forms/ClassDemoForm";
import type { BeadColour } from "@/content/classes";
import type { ProgramKey } from "@/lib/enquiry-schema";

/*
 * The plum "Book a free demo" panel (generators/blocks.py demo_block), with
 * id="book" — the target of the hero CTA and the header's "Book a free demo"
 * on class pages and Daycare. Left: Kalam note, heading, three numbered steps.
 * Right: the form, pre-set to this page's program, or any form passed as `form`
 * (About uses the general demo form with an "Interested in" choice).
 */
type ProgramForm = { program: ProgramKey; programName: string; colour: BeadColour; form?: never };
type OtherForm = { form: ReactNode; program?: never; programName?: never; colour?: never };

type DemoBlockProps = (ProgramForm | OtherForm) & {
  heading: string;
  note?: string;
  /** Daycare's second step reads "You see the daycare space". */
  secondStep?: string;
  submitLabel?: string;
  sentHeading?: string;
};

const stepBead = ["bg-coral", "bg-lavender", "bg-mint"] as const;

export function DemoBlock({
  heading,
  program,
  programName,
  colour,
  form,
  note = "Free, no obligation",
  secondStep = "Your child tries a real class",
  submitLabel = "Book my free demo",
  sentHeading = "Demo request received!",
}: DemoBlockProps) {
  const steps = ["We call you back", secondStep, "You decide, no pressure"];
  return (
    <section id="book" aria-labelledby="book-h" className="scroll-mt-6 px-(--gutter) pb-(--section-y) max-md:pb-20">
      <div className="mx-auto grid max-w-site grid-cols-[1fr_1.1fr] items-start gap-14 rounded-xl bg-ink p-14 text-white max-md:grid-cols-1 max-md:gap-10 max-md:p-7 max-sm:p-[22px]">
        <div>
          <p className="m-0 inline-block rotate-[-3deg] font-hand text-2xl text-butter">{note}</p>
          <h2
            id="book-h"
            className="mt-2.5 mb-3.5 text-[52px] leading-[1.05] font-extrabold tracking-[-1.5px] text-balance max-md:text-[38px] max-sm:text-[32px] max-sm:tracking-[-0.8px]"
          >
            {heading}
          </h2>
          <p className="mt-0 mb-8 text-lg leading-[1.55] text-on-dark">
            Leave your details and we’ll call or WhatsApp you within 24 hours to fix a time.
          </p>
          <ol className="m-0 grid list-none gap-4 p-0 text-lg">
            {steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className={`grid size-9 flex-none place-items-center rounded-pill font-extrabold text-ink ${stepBead[i]}`}
                >
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-md bg-dark-panel-2 p-8 max-sm:p-5">
          {form ??
            (program && programName && colour && (
              <ClassDemoForm
                program={program}
                programName={programName}
                colour={colour}
                submitLabel={submitLabel}
                sentHeading={sentHeading}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
