"use client";

import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  GA_ID,
  OPEN_CONSENT_EVENT,
  initGtag,
  readConsent,
  revokeGtag,
  saveConsent,
  trackEvent,
  type Consent,
} from "@/lib/analytics";

/*
 * Analytics consent card + GA4 loader (SECURITY-PROMPT §4). Not in the designs;
 * built in the site's style for Mayank to restyle if he wants.
 *
 * - Small and non-blocking: bottom-left on wider screens; on phones it sits above
 *   the WhatsApp button, so it never covers it. It also steps aside (hidden)
 *   whenever it would cover a form's submit button.
 * - Two equal buttons, "Allow analytics" and "No thanks". The choice is kept in
 *   localStorage; the footer's "Cookie choices" reopens the card.
 * - gtag.js loads only after "Allow analytics" (next/script with src, no inline
 *   script). WhatsApp and call taps are counted with one delegated listener.
 * - The card is in the static HTML and shown by CSS only while <html> has the
 *   `consent-ask` class, which the layout's head script adds before first paint
 *   when no choice is stored. So it paints with the page (no late LCP), and
 *   visitors who already chose never see it flash.
 */
const ASK = "consent-ask";
export function Analytics() {
  if (!GA_ID) return null;
  return <AnalyticsInner />;
}

function AnalyticsInner() {
  const [consent, setConsent] = useState<Consent | null>(null);
  // Rendered from the start; visible only under html.consent-ask (see above).
  const [open, setOpen] = useState(true);
  const [covering, setCovering] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  // First visit: show the card. Returning visitor who allowed analytics: load GA.
  useEffect(() => {
    const saved = readConsent();
    if (saved === "granted") initGtag();
    // Reading localStorage can only happen after hydration, so this one-off sync is intended.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(saved);
    if (saved === null) document.documentElement.classList.add(ASK); // in case the head script couldn't
    else setOpen(false);
  }, []);

  // "Cookie choices" in the footer reopens the card and moves focus to it.
  useEffect(() => {
    const reopen = () => {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      document.documentElement.classList.add(ASK);
      setOpen(true);
      requestAnimationFrame(() => cardRef.current?.focus());
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  // WhatsApp and call taps anywhere on the site (no personal data, see lib/analytics).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) trackEvent("whatsapp_click");
      else if (href.startsWith("tel:")) trackEvent("call_click");
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  // Never cover a form's submit button: hide the card while one sits under it.
  useEffect(() => {
    if (!open) return;
    let frame = 0;
    const check = () => {
      frame = 0;
      const card = cardRef.current;
      if (!card) return;
      const c = card.getBoundingClientRect();
      const hit = [...document.querySelectorAll<HTMLElement>('form [type="submit"]')].some((b) => {
        const r = b.getBoundingClientRect();
        return r.width > 0 && r.left < c.right && r.right > c.left && r.top < c.bottom && r.bottom > c.top;
      });
      setCovering(hit);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [open]);

  const choose = useCallback((value: Consent) => {
    saveConsent(value);
    if (value === "granted") {
      (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = false;
      if (window.gtag) window.gtag("consent", "update", { analytics_storage: "granted" });
      else initGtag();
    } else {
      revokeGtag();
    }
    setConsent(value);
    document.documentElement.classList.remove(ASK);
    setOpen(false);
    returnFocus.current?.focus();
    returnFocus.current = null;
  }, []);

  const button =
    "min-h-(--tap) flex-1 cursor-pointer rounded-pill border-2 border-ink bg-ink px-3 text-[15px] whitespace-nowrap font-semibold text-white " +
    "transition-transform duration-200 ease-soft hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:hover:translate-y-0";

  return (
    <>
      {consent === "granted" && (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      )}
      {open && (
        <section
          ref={cardRef}
          tabIndex={-1}
          aria-labelledby="consent-h"
          className={`consent-card fixed bottom-6 left-6 z-40 w-[min(380px,calc(100vw-48px))] rounded-[24px] border-3 border-ink bg-white p-5 text-ink shadow-[0_10px_30px_rgba(42,23,68,0.18)] outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus max-sm:right-4 max-sm:bottom-[94px] max-sm:left-4 max-sm:w-auto max-sm:p-4 ${
            covering ? "invisible opacity-0" : "opacity-100"
          }`}
        >
          <h2 id="consent-h" className="m-0 text-lg font-bold">
            Allow analytics?
          </h2>
          <p className="mt-1.5 mb-4 text-[15px] leading-[1.5] text-text">
            We’d like to use Google Analytics to see which pages help parents most. It stays off unless you allow it.
            No ads, and nothing about your child. See our{" "}
            <Link href="/privacy" className="font-semibold text-ink underline underline-offset-2">
              privacy notice
            </Link>
            .
          </p>
          <div className="flex gap-2.5 max-[339px]:flex-col">
            <button type="button" className={button} onClick={() => choose("granted")}>
              Allow analytics
            </button>
            <button type="button" className={button} onClick={() => choose("denied")}>
              No thanks
            </button>
          </div>
        </section>
      )}
    </>
  );
}

/** Footer link that reopens the card. Rendered only when analytics is set up. */
export function CookieChoicesButton({ className = "" }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
      className={`cursor-pointer border-0 bg-transparent p-0 text-[15px] text-text hover:underline ${className}`}
    >
      Cookie choices
    </button>
  );
}
