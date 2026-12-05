"use client";

import { WhatsAppIcon } from "@/components/icons";
import { PillButton } from "@/components/ui/PillButton";
import { site } from "@/content/site";

/*
 * Something broke while showing a page (SECURITY-PROMPT §1.9). Friendly words
 * only: never the error message, stack or digest. The header and footer stay.
 */
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="px-(--gutter) pt-16 pb-[104px] max-md:pb-20">
      <title>Something went wrong | Brain Yoga Classes</title>
      <div className="mx-auto max-w-[720px]">
        <p aria-hidden="true" className="m-0 inline-block rotate-[-3deg] font-hand text-[26px] text-red-ink">
          oops, a bead slipped…
        </p>
        <h1 className="mt-2 mb-0 text-[64px] leading-[1.04] font-extrabold tracking-[-2px] text-balance max-md:text-[44px] max-sm:text-[36px] max-sm:tracking-[-1px]">
          Something went wrong
        </h1>
        <p className="mt-5 mb-0 text-lead leading-[1.55] text-text max-sm:text-lg">
          Sorry, this page didn’t load properly. Please try again. If it keeps happening, message us on WhatsApp and
          we’ll help you straight away.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-(--tap) cursor-pointer items-center rounded-pill border-0 bg-ink px-6 text-[17px] font-semibold text-white"
          >
            Try again
          </button>
          <PillButton href="/" tone="coral">
            Go to Home
          </PillButton>
          <a
            href={site.whatsappHref}
            className="inline-flex min-h-(--tap) items-center gap-2 rounded-pill bg-whatsapp px-5 text-[17px] font-semibold text-white no-underline hover:text-white"
          >
            <WhatsAppIcon size={20} /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
