import { QuickDemoForm } from "@/components/forms/QuickDemoForm";
import { CentreMap } from "@/components/illustrations/CentreMap";
import { Reveal } from "@/components/sections/Reveal";
import { beadBg } from "@/content/classes";
import { startSteps } from "@/content/home";
import { site } from "@/content/site";

/*
 * "Starting is easy" (Main.dc.html "START", id="visit" — the header CTA's
 * target on the homepage): three steps, the demo form, and the visit card.
 */
export function StartSection() {
  return (
    <section id="visit" aria-labelledby="start-h" className="scroll-mt-6 px-(--gutter) py-(--section-y) max-md:py-20">
      <div className="mx-auto max-w-site">
        <Reveal>
          <h2
            id="start-h"
            className="text-[72px] leading-none font-extrabold tracking-[-2.5px] max-md:text-[38px] max-md:tracking-[-1.2px] max-sm:text-[32px] max-sm:tracking-[-0.8px]"
          >
            Starting is easy
          </h2>
        </Reveal>

        <ol className="mt-12 mb-14 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-8 p-0 max-sm:mt-8 max-sm:mb-10 max-sm:gap-6">
          {startSteps.map((step, i) => (
            <li key={step.title}>
              <span
                aria-hidden="true"
                className={`grid size-16 place-items-center rounded-pill text-[28px] font-extrabold shadow-[inset_-6px_-6px_0_rgba(42,23,68,.12)] ${beadBg[step.colour]}`}
              >
                {i + 1}
              </span>
              <h3 className="mt-[18px] mb-1.5 text-2xl font-bold">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="m-0 text-[17px] leading-normal text-text">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1">
          <div className="rounded-lg bg-ink p-10 text-white max-md:p-7 max-sm:p-[22px]">
            <QuickDemoForm />
          </div>

          <div className="flex flex-col rounded-lg bg-lavender-50 p-10 max-md:p-7 max-sm:p-[22px]">
            <h3 className="text-[30px] leading-[1.15] font-bold tracking-[-0.5px] max-sm:text-[26px]">Visit the centre</h3>
            <address className="mt-2.5 mb-5 text-[17px] leading-[1.6] text-text not-italic">
              3BA 610, 6th Floor, Tower 3, River Heights Society, Raj Nagar Extension, Ghaziabad 201003
            </address>
            <a
              href={site.mapsHref}
              className="mb-[22px] self-start border-b-2 border-coral pb-0.5 text-[17px] font-semibold no-underline"
            >
              Open in Google Maps
            </a>
            {/* Grows with the form panel beside it, but caps at 300px so the drawing isn't over-zoomed;
                any extra height goes above the map (mt-auto). */}
            <a
              href={site.mapsHref}
              aria-label="Map of the centre in River Heights Society. Opens Google Maps"
              className="relative mt-auto block max-h-[300px] min-h-[190px] flex-auto overflow-hidden rounded-sm border-3 border-ink bg-[#F1EEE7]"
            >
              <CentreMap className="absolute inset-0 block" />
              <span className="absolute bottom-3 left-3 rounded-pill bg-ink px-3.5 py-[7px] text-sm font-semibold text-white">
                Get directions
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
