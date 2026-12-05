"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import { SearchIcon } from "@/components/icons";
import { Section } from "@/components/sections/Section";
import { Accordion } from "@/components/ui/Accordion";
import { allFaqs, faqCategories, type FaqCategory } from "@/content/faqs";
import { site } from "@/content/site";

/*
 * /faqs search + tabs + answers (Faqs.dc.html, FaqsStates.dc.html).
 *
 * - Tabs (For students / parents / teachers) show one group; arrow keys move
 *   between tabs (WAI-ARIA tabs pattern).
 * - Typing in the search hides the tabs and searches all three groups;
 *   each result shows who it's for. The count is announced.
 * - No results: "hmm, nothing yet", try a shorter word, WhatsApp or clear.
 *
 * The search box sits in the hero and the answers in the paper section below,
 * so this renders both; the page passes in the hero heading and the sidebar
 * (server-rendered).
 */
export function FaqExplorer({ heroIntro, aside }: { heroIntro: ReactNode; aside: ReactNode }) {
  const [term, setTerm] = useState("");
  const [cat, setCat] = useState<FaqCategory>("student");
  const baseId = useId();
  const q = term.trim().toLowerCase();
  const results = q
    ? allFaqs.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q))
    : allFaqs.filter((f) => f.cat === cat);
  const tagOf = (c: FaqCategory) => faqCategories.find((x) => x.id === c)?.tag ?? "";
  const items = results.map((f) => ({ q: f.q, a: f.a, tag: q ? tagOf(f.cat) : undefined }));
  const resultText = q ? (results.length ? `${results.length} ${results.length === 1 ? "answer" : "answers"} found` : "") : "";

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = faqCategories.length;
    const to =
      e.key === "ArrowRight" ? (i + 1) % n : e.key === "ArrowLeft" ? (i - 1 + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    setCat(faqCategories[to].id);
    document.getElementById(`${baseId}-tab-${faqCategories[to].id}`)?.focus();
  };

  const pill = (on: boolean) =>
    `inline-flex min-h-(--tap) cursor-pointer items-center gap-2.5 rounded-pill border-2 border-ink py-2.5 pr-3 pl-5 text-base font-semibold ${
      on ? "bg-ink text-white" : "bg-white text-ink hover:bg-lavender-50"
    }`;
  const count = (on: boolean) =>
    `grid h-[26px] min-w-[26px] place-items-center rounded-pill px-1.5 text-[13px] font-bold ${on ? "bg-coral text-ink" : "bg-lavender-100"}`;

  return (
    <>
      {/* Hero, with the search box */}
      <section className="px-(--gutter) pb-14">
        <div className="mx-auto grid max-w-site grid-cols-[1.2fr_1fr] items-end gap-14 max-md:grid-cols-1 max-md:gap-8">
          {heroIntro}
          <div role="search">
            <label htmlFor={`${baseId}-search`} className="mb-2 block text-base font-semibold">
              Search the answers
            </label>
            <div className="relative">
              <SearchIcon size={22} className="pointer-events-none absolute top-1/2 left-[18px] -translate-y-1/2 text-muted" />
              <input
                id={`${baseId}-search`}
                type="search"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Try “demo”, “timing” or “daycare”"
                maxLength={60}
                autoComplete="off"
                className="w-full rounded-pill border-2 border-ink bg-white py-3.5 pr-4 pl-[52px] text-lg text-ink outline-none focus:border-coral"
              />
            </div>
            <p aria-live="polite" className="mt-2.5 mb-0 ml-1 min-h-5 text-[15px] text-muted">
              {resultText}
            </p>
          </div>
        </div>
      </section>

      {/* Tabs + answers, with the sidebar */}
      <Section tone="paper" doodles="words" padding="pt-[72px] pb-[104px] max-md:pt-14 max-md:pb-20">
        <div className="grid grid-cols-[1.6fr_1fr] items-start gap-12 max-md:grid-cols-1 max-md:gap-8">
          <div className="min-w-0">
            {!q && (
              <div role="tablist" aria-label="Who is asking" className="mb-6 flex flex-wrap gap-2">
                {faqCategories.map((c, i) => {
                  const on = cat === c.id;
                  return (
                    <button
                      key={c.id}
                      id={`${baseId}-tab-${c.id}`}
                      role="tab"
                      type="button"
                      aria-selected={on}
                      aria-controls={`${baseId}-panel`}
                      tabIndex={on ? 0 : -1}
                      onClick={() => setCat(c.id)}
                      onKeyDown={(e) => onTabKey(e, i)}
                      className={pill(on)}
                    >
                      {c.label}
                      <span className={count(on)}>{allFaqs.filter((f) => f.cat === c.id).length}</span>
                    </button>
                  );
                })}
              </div>
            )}
            <div
              id={`${baseId}-panel`}
              role={q ? undefined : "tabpanel"}
              aria-labelledby={q ? undefined : `${baseId}-tab-${cat}`}
              className="rounded-lg bg-white px-8 pt-2 pb-3 max-sm:rounded-md max-sm:px-5"
            >
              {/* Keeps the heading order h1 → h2 → h3 for the questions; the tabs already show it visually. */}
              <h2 className="sr-only">
                {q
                  ? "Answers that match your search"
                  : `Questions ${faqCategories.find((c) => c.id === cat)?.label.toLowerCase() ?? ""}`}
              </h2>
              {items.length > 0 ? (
                <Accordion key={`${q}|${cat}`} items={items} defaultOpen={q ? -1 : 0} headingLevel={3} variant="card" />
              ) : (
                <div className="px-2 pt-10 pb-9">
                  <span aria-hidden="true" className="inline-block rotate-[-2deg] font-hand text-[28px] text-red-ink">
                    hmm, nothing yet
                  </span>
                  <p className="mt-2 mb-1.5 text-2xl font-extrabold tracking-[-0.4px]">No answers for “{term.trim()}”</p>
                  <p className="mt-0 mb-[22px] text-[17px] leading-[1.55] text-text">
                    Try a shorter word, or ask us directly. We usually reply on WhatsApp the same day.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={site.whatsappHref}
                      className="inline-flex min-h-(--tap) items-center rounded-pill bg-whatsapp px-5 py-[13px] text-base font-semibold text-white no-underline hover:text-white"
                    >
                      Ask on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setTerm("");
                        document.getElementById(`${baseId}-search`)?.focus();
                      }}
                      className="min-h-(--tap) cursor-pointer rounded-pill border-2 border-ink bg-white px-5 py-[11px] text-base font-semibold text-ink"
                    >
                      Clear search
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          {aside}
        </div>
      </Section>
    </>
  );
}
