"use client";

import { site } from "@/content/site";
import { fontVariables } from "@/lib/fonts";
import "@/styles/globals.css";

/*
 * Last-resort error page, used only if the root layout itself fails
 * (SECURITY-PROMPT §1.9). It replaces the whole document, so it brings its own
 * <html>, <body>, styles and fonts. Never shows the error's details.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en-IN" className={fontVariables}>
      <body>
        <title>Something went wrong | Brain Yoga Classes</title>
        <main className="grid min-h-dvh place-items-center px-(--gutter) py-16">
          <div className="max-w-[640px]">
            <h1 className="m-0 text-[48px] leading-[1.05] font-extrabold tracking-[-1.4px] max-sm:text-[36px]">
              Something went wrong
            </h1>
            <p className="mt-4 mb-0 text-lg leading-[1.55] text-text">
              Sorry, the site didn’t load properly. Please try again, or message us on WhatsApp at {site.phoneDisplay}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => retry()}
                className="inline-flex min-h-(--tap) cursor-pointer items-center rounded-pill border-0 bg-ink px-6 text-[17px] font-semibold text-white"
              >
                Try again
              </button>
              <a
                href={site.whatsappHref}
                className="inline-flex min-h-(--tap) items-center rounded-pill bg-whatsapp px-6 text-[17px] font-semibold text-white no-underline hover:text-white"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
