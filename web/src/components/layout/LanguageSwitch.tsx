"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Globe } from "@/components/icons";

/*
 * English / हिंदी switch from the design. Hindi pages are planned (BUILD-BRIEF §2)
 * but not built yet, so English stays selected. Choosing हिंदी shows a short note
 * instead of pretending to switch. When /hi/ routes exist, this becomes two links.
 */
// The pills are drawn at the design's size; the ::before extends each tap area to ≥ 44px tall.
const segment =
  "relative cursor-pointer rounded-pill border-0 leading-[1.1] font-semibold transition-colors duration-200 " +
  "before:absolute before:inset-x-0 before:-inset-y-2 before:content-['']";

export function LanguageSwitch() {
  const [note, setNote] = useState(false);
  const englishRef = useRef<HTMLButtonElement>(null);
  const hindiRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!note) return;
    const t = window.setTimeout(() => setNote(false), 4000);
    return () => window.clearTimeout(t);
  }, [note]);

  // Radio group keyboard pattern: arrows move between the two options.
  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      hindiRef.current?.focus();
      setNote(true);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      englishRef.current?.focus();
    } else if (e.key === "Escape") {
      setNote(false);
    }
  }

  return (
    <div className="relative flex-none">
      <div
        role="radiogroup"
        aria-label="Website language"
        onKeyDown={onKeyDown}
        className="inline-flex items-center gap-0.5 rounded-pill border-2 border-ink p-[3px]"
      >
        <Globe size={18} className="mr-1 ml-2 flex-none max-sm:hidden" />
        <button
          ref={englishRef}
          type="button"
          role="radio"
          aria-checked="true"
          tabIndex={0}
          className={`${segment} bg-ink px-3.5 py-[7px] text-[14.5px] text-white max-sm:px-2.5 max-sm:py-1.5`}
        >
          English
        </button>
        <button
          ref={hindiRef}
          type="button"
          role="radio"
          lang="hi"
          aria-checked="false"
          aria-disabled="true"
          aria-describedby="lang-note"
          tabIndex={-1}
          onClick={() => setNote(true)}
          className={`${segment} bg-transparent px-3.5 py-1.5 font-hindi text-base text-ink hover:bg-lavender-100 max-sm:px-2.5`}
        >
          हिंदी
        </button>
      </div>
      <p
        id="lang-note"
        role="status"
        className={`absolute top-full right-0 z-40 mt-2 w-max max-w-[220px] rounded-sm bg-ink px-3.5 py-2 text-sm leading-snug text-white shadow-lift transition-opacity duration-200 ${
          note ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {note ? "Hindi pages are coming soon." : ""}
      </p>
    </div>
  );
}
