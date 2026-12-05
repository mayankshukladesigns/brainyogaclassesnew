"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { getClass, type ClassKey } from "@/content/classes";
import { FINDER_MAX, FINDER_MIN, programCards, programGroups, type ProgramCard } from "@/content/programs";
import { site } from "@/content/site";

/*
 * /programs: the "How old is your child?" bead rod and the three groups of
 * class cards (Programs.dc.html, ProgramsStates.dc.html).
 *
 * Picking an age springs that bead up in coral; cards for other ages fade to
 * 32% with a short stagger but stay clickable; matching cards' age chips turn
 * coral; the result line is announced (aria-live). "<4" says classes start at
 * 4 and points to daycare. Tap the picked bead again, or "Show all 10
 * classes", to reset. Without JavaScript every card simply shows.
 *
 * The card illustrations are rendered on the server and passed in as `art`.
 */
const ages = Array.from({ length: FINDER_MAX - FINDER_MIN + 1 }, (_, i) => FINDER_MIN + i);

function beadLabel(a: number) {
  if (a === FINDER_MIN) return { label: "<4", aria: "Under 4 years old" };
  if (a === FINDER_MAX) return { label: "16+", aria: "16 years or older" };
  return { label: String(a), aria: `${a} years old` };
}

function fitsAge(card: ProgramCard, age: number | null) {
  return age === null || (age >= card.minAge && age <= card.maxAge);
}

const allKeys = programGroups.flatMap((g) => g.keys);
/** Position of each card on the page, for the fade stagger. */
const cardOrder = new Map(allKeys.map((k, i) => [k, i]));

export function ProgramsExplorer({ art }: { art: Record<ClassKey, ReactNode> }) {
  const [age, setAge] = useState<number | null>(null);
  const under4 = age === FINDER_MIN;
  const count = age === null ? allKeys.length : allKeys.filter((k) => fitsAge(programCards[k], age)).length;
  // "an 8-year-old", "an 11-year-old", otherwise "a 7-year-old".
  const who = age === FINDER_MAX ? "a child aged 16 or older" : `${age === 8 || age === 11 ? "an" : "a"} ${age}-year-old`;

  let result = "Tap an age to see the classes that fit.";
  let note = "all 10 classes are shown";
  if (under4) {
    result = "Our classes start at age 4. For younger children, ask us about daycare.";
    note = "we’d love to meet them at daycare";
  } else if (age !== null) {
    result = `${count} of 10 classes fit ${who}.`;
    note = age === FINDER_MAX ? "Hindi classes are open to adults too." : "the faded ones are for other ages";
  }

  return (
    <>
      <div className="px-(--gutter)">
        <div className="mx-auto max-w-site">
          <div
            role="group"
            aria-labelledby="finder-h"
            className="mt-12 rounded-[36px] bg-lavender-50 px-9 pt-[30px] pb-[34px] max-md:px-6 max-sm:mt-10 max-sm:rounded-md max-sm:px-[18px] max-sm:pt-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h2 id="finder-h" className="m-0 text-[28px] font-extrabold tracking-[-0.6px] max-sm:text-2xl">
                How old is your child?
              </h2>
              {age !== null && (
                <button
                  type="button"
                  onClick={() => setAge(null)}
                  className="min-h-(--tap) cursor-pointer border-0 bg-transparent p-0 text-base font-semibold text-ink"
                >
                  <span className="border-b-2 border-coral pb-0.5">Show all 10 classes</span>
                </button>
              )}
            </div>

            <div className="relative mt-[18px] overflow-x-auto pt-5 pb-2 max-md:-mx-6 max-md:px-6 max-sm:-mx-[18px] max-sm:px-[18px]">
              <div className="relative flex min-w-[820px] justify-between gap-1.5">
                <span aria-hidden="true" className="absolute inset-x-0 top-[26px] h-1 rounded-[2px] bg-ink" />
                {ages.map((a) => {
                  const on = age === a;
                  const { label, aria } = beadLabel(a);
                  return (
                    <button
                      key={a}
                      type="button"
                      aria-pressed={on}
                      aria-label={aria}
                      onClick={() => setAge(on ? null : a)}
                      className={`relative grid size-14 flex-none cursor-pointer place-items-center rounded-pill border-2 border-ink p-0 text-lg font-bold text-ink shadow-bead transition-[translate,scale,background-color] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] motion-reduce:transition-none ${
                        on ? "-translate-y-2.5 scale-112 bg-coral" : "bg-white hover:bg-coral-tint"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-[18px] gap-y-1.5">
              <p aria-live="polite" className="m-0 text-lg font-semibold">
                {result}
              </p>
              <span aria-hidden="true" className="inline-block rotate-[-2deg] font-hand text-xl text-focus">
                {note}
              </span>
              {under4 && (
                <span className="flex flex-wrap gap-x-[18px] gap-y-1.5">
                  <Link href="/daycare" className="border-b-[3px] border-coral pb-0.5 text-[17px] font-bold no-underline">
                    See daycare
                  </Link>
                  <a href={site.whatsappHref} className="border-b-[3px] border-coral pb-0.5 text-[17px] font-bold no-underline">
                    WhatsApp us
                  </a>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {programGroups.map((group) => (
        <section key={group.id} aria-labelledby={group.id} className="px-(--gutter) pt-[72px] max-sm:pt-14">
          <div className="mx-auto grid max-w-site grid-cols-[300px_1fr] items-start gap-12 max-md:grid-cols-1 max-md:gap-7">
            <div className="sticky top-6 max-md:static">
              <h2
                id={group.id}
                className="m-0 text-[44px] leading-[1.05] font-extrabold tracking-[-1.2px] text-balance max-md:text-[38px] max-sm:text-[32px] max-sm:tracking-[-0.8px]"
              >
                {group.title}
              </h2>
              <p className="mt-3.5 mb-0 text-lg leading-[1.55] text-text">{group.intro}</p>
              <span aria-hidden="true" className="mt-3.5 inline-block rotate-[-2deg] font-hand text-[21px] text-red-ink">
                {group.note}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-[22px] max-md:grid-cols-1">
              {group.keys.map((k, i) => {
                const card = programCards[k];
                const wide = group.wideLast && i === group.keys.length - 1;
                const fits = fitsAge(card, age) && !under4;
                const highlight = age !== null && fits;
                const delay: CSSProperties = { transitionDelay: `${(cardOrder.get(k) ?? 0) * 30}ms` };
                return (
                  <div key={k} className={`min-w-0 ${wide ? "col-span-full" : ""}`}>
                    <article
                      className={`h-full overflow-hidden rounded-md border-3 border-ink bg-white transition-[opacity,filter] duration-300 ease-soft motion-reduce:transition-none ${
                        fits || age === null ? "" : "opacity-32 grayscale-70"
                      }`}
                      style={delay}
                    >
                      <div className={`grid h-full ${wide ? "grid-cols-[1fr_1.1fr] max-md:grid-cols-1" : "grid-rows-[auto_1fr]"}`}>
                        <div
                          aria-hidden="true"
                          className={`grid place-items-center overflow-hidden ${card.tint} ${
                            wide
                              ? "min-h-[220px] border-r-3 border-ink max-md:h-[156px] max-md:min-h-0 max-md:border-r-0 max-md:border-b-3"
                              : "h-[156px] border-b-3 border-ink"
                          }`}
                        >
                          {art[k]}
                        </div>
                        <div className="grid content-start gap-2.5 px-[26px] pt-[22px] pb-[26px] max-sm:px-5">
                          <span
                            className={`justify-self-start rounded-pill px-3 py-[5px] text-[15px] font-bold transition-colors duration-200 ${
                              highlight ? "bg-coral text-ink" : "bg-lavender-150 text-text"
                            }`}
                          >
                            {card.ageLabel}
                          </span>
                          <h3 className="m-0 text-[27px] leading-[1.1] font-extrabold tracking-[-0.6px] max-sm:text-2xl">{card.name}</h3>
                          <p className="m-0 text-[17px] leading-[1.55] text-text">{card.description}</p>
                          <Link
                            href={`/${getClass(k).slug}`}
                            className="mt-1.5 inline-flex min-h-(--tap) items-center justify-self-start text-[17px] font-bold no-underline"
                          >
                            <span className="border-b-[3px] border-coral pb-0.5">
                              See the class<span className="sr-only">: {card.name}</span>
                            </span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
