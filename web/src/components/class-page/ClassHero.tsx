import Image from "next/image";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { TicketStrip } from "@/components/sections/TicketStrip";
import { GhostButton } from "@/components/ui/GhostButton";
import { PillButton } from "@/components/ui/PillButton";
import type { ClassPage } from "@/content/class-pages";
import { beadBg, getClass } from "@/content/classes";
import { site } from "@/content/site";

/*
 * Class-page hero (ProgramAbacus.dc.html "HERO"): breadcrumbs, category bead,
 * h1, lede, two CTAs, the arch photo with the class-coloured frame and the
 * butter Kalam sticker, then the facts ticket (the first of the two places a
 * fee may appear).
 */
const frame = {
  coral: "border-coral",
  lavender: "border-lavender",
  butter: "border-butter",
  mint: "border-mint",
  sky: "border-sky",
  peach: "border-peach",
} as const;

export function ClassHero({ page }: { page: ClassPage }) {
  const c = getClass(page.key);
  const cta = c.name.length < 16 ? `Book a free ${c.name} demo` : "Book a free demo";
  return (
    <section className="px-(--gutter) pt-5 pb-[72px] max-sm:pb-14">
      <div className="mx-auto max-w-site">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Programs", href: "/programs" }, { label: c.name }]} />

        <div className="grid grid-cols-[1.25fr_1fr] items-center gap-14 max-md:grid-cols-1 max-md:gap-12">
          <div>
            <span className="inline-flex items-center gap-2.5 text-base font-semibold">
              <span aria-hidden="true" className={`size-4 rounded-pill shadow-[inset_-3px_-3px_0_rgba(42,23,68,.15)] ${beadBg[c.colour]}`} />
              {page.category}
            </span>
            <h1
              className={`mt-4 leading-[1.03] font-extrabold text-balance max-md:text-[48px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px] ${
                page.h1Large ? "text-[76px] tracking-[-2.5px]" : "text-[68px] tracking-[-2.2px]"
              }`}
            >
              {page.h1}
            </h1>
            <p className="mt-[22px] mb-0 max-w-[560px] text-lead leading-[1.55] text-text max-sm:text-lg">{page.lede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillButton href="#book" size="lg">
                {cta}
              </PillButton>
              <GhostButton href={site.whatsappHref}>Ask on WhatsApp</GhostButton>
            </div>
          </div>

          <div className="relative w-full max-w-[420px] justify-self-center">
            <div className={`aspect-[4/5] overflow-hidden rounded-[999px_999px_36px_36px] border-[6px] ${frame[c.colour]}`}>
              <Image
                src={page.photo.src}
                width={page.photo.width}
                height={page.photo.height}
                alt={page.photo.alt}
                sizes="(max-width: 899px) 90vw, 420px"
                loading="eager"
                fetchPriority="high"
                className="size-full object-cover"
                style={{ objectPosition: page.position }}
              />
            </div>
            <div className="absolute bottom-12 -left-9 rotate-[-4deg] rounded-[6px] bg-butter px-[18px] pt-2.5 pb-3 shadow-[0_14px_30px_-18px_rgba(42,23,68,.5)] max-md:-left-2.5 max-sm:bottom-8">
              <span className="block font-hand text-[26px] leading-[1.1] font-bold max-sm:text-[22px]" lang={page.key === "hindi" ? "hi" : undefined}>
                {page.sticker[0]}
              </span>
              <span className="block font-hand text-xl leading-[1.2] max-sm:text-lg">{page.sticker[1]}</span>
            </div>
          </div>
        </div>

        <TicketStrip items={page.ticket} className="mt-14 max-sm:mt-10" />
      </div>
    </section>
  );
}
