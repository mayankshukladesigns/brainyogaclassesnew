import type { CSSProperties } from "react";
import { beadBg, type BeadColour } from "@/content/classes";
import { BeadBand } from "./BeadBand";

/*
 * "How classes run" band (Main.dc.html "ABACUS: the signature"): three rods,
 * each a fact with beads on a wire. The beads are decorative; the facts are text.
 */
type Rod = {
  title: string;
  text: string;
  /** Bead colours in order; null leaves a gap on the wire. */
  beads: readonly (BeadColour | null)[];
  size: "lg" | "md";
  startDelay: number;
  step: number;
  note?: string;
};

const rods: readonly Rod[] = [
  {
    title: "One teacher for every five children",
    text: "Small batches, so every question gets answered and nobody sits lost at the back.",
    beads: ["coral", null, "lavender", "lavender", "lavender", "lavender", "lavender"],
    size: "lg",
    startDelay: 100,
    step: 60,
  },
  {
    title: "Ten classes under one roof",
    text: "Maths, languages, writing, confidence and art. Children often take two together.",
    beads: ["lavender", "lavender", "mint", "mint", "butter", "butter", "coral", "coral", "sky", "sky"],
    size: "md",
    startDelay: 500,
    step: 40,
  },
  {
    title: "A progress test every week",
    text: "You get regular updates, and free extra practice whenever a topic feels hard.",
    beads: ["butter", "butter", "butter", "butter"],
    size: "lg",
    startDelay: 950,
    step: 50,
    note: "one for each week",
  },
];

const beadSize = {
  // Phones: smaller beads so the longest rod (10 beads, or 4 beads + note) fits a 360px screen.
  lg: "size-[42px] shadow-[inset_-5px_-5px_0_rgba(42,23,68,.12)] max-sm:size-7 max-sm:shadow-[inset_-3px_-3px_0_rgba(42,23,68,.12)]",
  md: "size-9 shadow-[inset_-4px_-4px_0_rgba(42,23,68,.12)] max-sm:size-6 max-sm:shadow-[inset_-3px_-3px_0_rgba(42,23,68,.12)]",
} as const;

export function AbacusBand() {
  return (
    <section aria-labelledby="abacus-h" className="px-(--gutter) pt-8 pb-24 max-md:pb-16">
      <h2 id="abacus-h" className="sr-only">
        How classes run at Brain Yoga
      </h2>
      <BeadBand className="mx-auto max-w-site rounded-lg border-3 border-ink bg-[#FBF8FF] px-9 py-3 max-md:px-7 max-sm:px-5">
        {rods.map((rod, r) => (
          <div
            key={rod.title}
            className={`grid grid-cols-[1fr_1.35fr_1fr] items-center gap-8 max-md:grid-cols-1 max-md:gap-3.5 ${
              r === 0 ? "pt-8 pb-7" : r === rods.length - 1 ? "pt-7 pb-8" : "py-7"
            } ${r < rods.length - 1 ? "border-b-2 border-dashed border-field-border" : ""}`}
          >
            <h3 className="text-[30px] leading-[1.1] font-bold tracking-[-0.5px] max-sm:text-[26px]">{rod.title}</h3>
            <div aria-hidden="true" className="relative flex h-11 items-center gap-1.5 max-sm:gap-1">
              <span className="absolute inset-x-0 top-[21px] h-[3px] rounded-[2px] bg-ink" />
              {rod.beads.map((colour, i) =>
                colour ? (
                  <span
                    key={i}
                    className={`rod-bead relative flex-none rounded-pill ${beadSize[rod.size]} ${beadBg[colour]}`}
                    style={{ "--delay": `${rod.startDelay + i * rod.step}ms` } as CSSProperties}
                  />
                ) : (
                  <span key={i} className="w-10 flex-none max-sm:w-5" />
                ),
              )}
              {rod.note && (
                <span className="relative ml-3.5 bg-[#FBF8FF] px-1.5 font-hand text-xl whitespace-nowrap text-focus max-sm:ml-2 max-sm:text-base">
                  {rod.note}
                </span>
              )}
            </div>
            <p className="m-0 text-[17px] leading-normal text-text">{rod.text}</p>
          </div>
        ))}
      </BeadBand>
    </section>
  );
}
