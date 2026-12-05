/*
 * Google Analytics 4 with Consent Mode v2 (SECURITY-PROMPT §2.5 and §4).
 *
 * - Nothing from Google loads until the visitor taps "Allow analytics".
 *   The choice is kept in localStorage (not a cookie).
 * - ad_storage, ad_user_data and ad_personalization are always denied;
 *   Google signals and ad personalisation are off.
 * - Events carry no personal data: only the event name, the form type, the
 *   program key and the page path. Never names, numbers, ages, schools or free text.
 *
 * The measurement ID comes from NEXT_PUBLIC_GA_ID at build time. Without a valid
 * ID there is no analytics at all: no consent card, no "Cookie choices" link.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const rawId = process.env.NEXT_PUBLIC_GA_ID ?? "";
/** The GA4 measurement ID, or "" when unset or not shaped like G-XXXXXXX. */
export const GA_ID = /^G-[A-Z0-9]{4,15}$/.test(rawId) ? rawId : "";

export type Consent = "granted" | "denied";
export const CONSENT_KEY = "by-analytics-consent";
/** Fired by the footer's "Cookie choices" link to reopen the consent card. */
export const OPEN_CONSENT_EVENT = "by:open-consent";

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null; // storage blocked: ask again next time, never assume yes
  }
}

export function saveConsent(value: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // storage blocked: the choice lasts for this page view only
  }
}

/** Sets up dataLayer/gtag in bundled code (no inline script) before gtag.js loads. */
export function initGtag() {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js reads the `arguments` object itself, not an array copy.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("consent", "update", { analytics_storage: "granted" });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

/** "No thanks" after allowing: stop sending, and remove GA's cookies. */
export function revokeGtag() {
  if (!GA_ID) return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = true;
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.split(".").slice(-2).join(".")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !(name === "_ga" || name.startsWith("_ga_") || name === "_gid")) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

type EventName = "generate_lead" | "whatsapp_click" | "call_click";
type EventParams = { form_type?: string; program?: string };

/** Sends an event only if analytics is allowed and loaded. Unknown params are dropped. */
export function trackEvent(name: EventName, params: EventParams = {}) {
  if (typeof window === "undefined" || !GA_ID || !window.gtag) return;
  if (readConsent() !== "granted") return;
  const safe: Record<string, string> = { page_path: window.location.pathname };
  if (params.form_type) safe.form_type = params.form_type.slice(0, 40);
  if (params.program) safe.program = params.program.slice(0, 60);
  window.gtag("event", name, safe);
}
