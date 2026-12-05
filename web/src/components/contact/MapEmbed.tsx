"use client";

import { useEffect, useRef, useState } from "react";
import { CentreMap } from "@/components/illustrations/CentreMap";
import { site } from "@/content/site";

/*
 * Contact "Visit us" map (CLAUDE-CODE-PROMPT §6, SECURITY-PROMPT §2): a real
 * Google Maps embed, lazy-loaded in a sandboxed iframe with a title. The drawn
 * map sits underneath, so it shows while the embed loads, without JavaScript,
 * and if the embed never loads (ContactStates "Map didn't load"): then the
 * iframe is removed and a note says so. The address and the Google Maps link
 * are always on the page as text.
 *
 * The embed is only requested once the map is near the screen, so visitors who
 * never scroll to it send nothing to Google.
 */
const EMBED_SRC =
  "https://www.google.com/maps?q=" +
  encodeURIComponent("River Heights Society, Raj Nagar Extension, Ghaziabad, Uttar Pradesh 201003") +
  "&z=16&output=embed";

/** How long to wait for the embed before keeping the drawing instead. */
const LOAD_TIMEOUT_MS = 12_000;

export function MapEmbed() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"waiting" | "loading" | "loaded" | "failed">("waiting");

  useEffect(() => {
    const box = boxRef.current;
    if (!box || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("loading");
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(box);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (state !== "loading") return;
    const timer = window.setTimeout(() => setState((s) => (s === "loading" ? "failed" : s)), LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <div
      ref={boxRef}
      className="relative h-[420px] overflow-hidden rounded-lg border-3 border-ink bg-[#F1EEE7] max-md:h-[340px] max-sm:h-[300px]"
    >
      <CentreMap className="absolute inset-0 block" />

      {(state === "loading" || state === "loaded") && (
        <iframe
          src={EMBED_SRC}
          title="Google map of Brain Yoga Classes, River Heights Society, Raj Nagar Extension"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          onLoad={() => setState("loaded")}
          className={`absolute inset-0 size-full border-0 transition-opacity duration-300 ${
            state === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 rotate-[3deg] rounded-[8px] bg-butter px-3 py-1 font-hand text-xl"
      >
        6th floor, Tower 3
      </span>

      {state === "failed" && (
        <p
          role="status"
          className="absolute inset-x-4 top-4 m-0 mr-40 rounded-[14px] bg-white/95 px-4 py-2.5 text-[15px] font-semibold max-sm:mr-0 max-sm:top-auto max-sm:bottom-16"
        >
          The map couldn’t load.{" "}
          <span className="font-normal text-text">3BA 610, Tower 3, River Heights Society</span>
        </p>
      )}

      {/* Over the drawing only: once Google's map shows, its own links and attribution stay uncovered. */}
      {state !== "loaded" && (
        <a
          href={site.mapsHref}
          className="absolute bottom-4 left-4 inline-flex min-h-(--tap) items-center rounded-pill bg-ink px-4 text-[15px] font-semibold text-white no-underline hover:text-white"
        >
          Get directions<span className="sr-only"> in Google Maps</span>
        </a>
      )}
    </div>
  );
}
