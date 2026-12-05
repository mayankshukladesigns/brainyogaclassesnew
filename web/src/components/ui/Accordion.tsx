"use client";

import * as m from "motion/react-m";
import { useId, useState, type ReactNode } from "react";

/*
 * FAQ accordion from the design (blocks.py faq_list_html): one answer open at a
 * time, "+" turns into "×", the answer's height animates (BUILD-BRIEF §5).
 *
 * Every answer stays in the HTML even when closed (search engines and the
 * FAQPage JSON-LD read it); closed answers are collapsed and `inert`, so they
 * are skipped by keyboard and screen readers.
 */
export type AccordionItem = {
  q: string;
  a: ReactNode;
  /** Small chip before the question (FAQ search results: "Students", "Parents"…). */
  tag?: string;
};

type AccordionProps = {
  items: readonly AccordionItem[];
  /** Index open on load; -1 for none. The designs open the first one. */
  defaultOpen?: number;
  /** Heading level of each question (the design uses h3 under a section h2). */
  headingLevel?: 2 | 3 | 4;
  /** "rule": plum line on top (default). "card": no outer lines, for lists inside a white card. */
  variant?: "rule" | "card";
  className?: string;
};

export function Accordion({
  items,
  defaultOpen = 0,
  headingLevel = 3,
  variant = "rule",
  className = "",
}: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const baseId = useId();
  const Heading = `h${headingLevel}` as const;

  return (
    <div className={`${variant === "rule" ? "border-t-2 border-ink" : ""} ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <div
            key={item.q}
            className={variant === "card" && i === items.length - 1 ? "" : "border-b border-divider"}
          >
            <Heading className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent py-[22px] text-left text-xl leading-snug font-semibold text-ink max-sm:text-lg"
              >
                <span>
                  {item.tag && (
                    <span className="mr-2.5 inline-block rounded-pill bg-lavender-100 px-2.5 py-[3px] align-[3px] text-[13px] font-bold">
                      {item.tag}
                    </span>
                  )}
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className={`grid size-[34px] flex-none place-items-center rounded-pill text-2xl leading-none font-medium transition-[rotate,background-color] duration-200 ease-soft ${
                    isOpen ? "rotate-45 bg-coral" : "bg-lavender-100"
                  }`}
                >
                  +
                </span>
              </button>
            </Heading>
            <m.div
              id={panelId}
              initial={false}
              animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              className="overflow-hidden"
              inert={!isOpen}
            >
              <div className="max-w-[640px] pb-[22px] text-[17px] leading-[1.6] text-text">{item.a}</div>
            </m.div>
          </div>
        );
      })}
    </div>
  );
}
