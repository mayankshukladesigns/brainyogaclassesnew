import Image from "next/image";
import type { CSSProperties } from "react";
import { GhostButton } from "@/components/ui/GhostButton";
import { PillButton } from "@/components/ui/PillButton";
import { photos } from "@/content/images";
import { site } from "@/content/site";

/*
 * Homepage hero (Main.dc.html "HERO"). The headline is split into three
 * masked lines for the first-load reveal (globals.css "Homepage first load").
 * The photo pill is decorative (alt=""), as in the design.
 */
function Sparkle({ className, fill, size }: { className: string; fill: string; size: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className={`absolute -z-10 ${className}`}>
      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12C7 11 11 7 12 0z" fill={fill} />
    </svg>
  );
}

const line = (i: number) => ({ "--line": i }) as CSSProperties;

const avatars = [
  { photo: photos.selfie, position: "40% 40%" },
  { photo: photos.achievers, position: "50% 60%" },
  { photo: photos.classroom1, position: "50% 50%" },
  { photo: photos.stage, position: "50% 50%" },
];

export function HomeHero() {
  return (
    <section id="top" className="relative isolate px-(--gutter) pt-14 pb-10 text-center max-sm:pt-10">
      <Sparkle className="top-[70px] left-[12%]" fill="var(--lavender)" size={44} />
      <Sparkle className="top-[200px] right-[13%]" fill="var(--butter)" size={30} />

      <h1 className="mx-auto max-w-[1080px] text-[92px] leading-[1.04] font-extrabold tracking-[-3px] max-lg:text-[72px] max-lg:tracking-[-2.4px] max-md:text-[50px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px]">
        <span className="hero-line" style={line(0)}>
          <span>After-school classes </span>
        </span>
        <span className="hero-line" style={line(1)}>
          <span>
            your child will{" "}
            <span className="hero-pill mx-[0.065em] -mt-[0.09em] inline-block h-[1em] w-[2.28em] overflow-hidden rounded-pill border-4 border-butter align-middle max-sm:border-[3px]">
              <Image
                src={photos.hero.src}
                width={photos.hero.width}
                height={photos.hero.height}
                alt=""
                sizes="(max-width: 559px) 92px, (max-width: 899px) 114px, 210px"
                loading="eager"
                className="size-full object-cover object-[45%_40%]"
              />
            </span>{" "}
          </span>
        </span>
        <span className="hero-line" style={line(2)}>
          <span>look forward to</span>
        </span>
      </h1>

      <p className="mx-auto mt-7 max-w-[640px] text-lead leading-[1.55] text-text max-sm:text-lg">
        Abacus, Vedic Maths, Spoken English and seven more after-school classes for children aged 4 and up, in small
        batches at Raj Nagar Extension, Ghaziabad.
      </p>

      <div className="relative mt-8 flex flex-wrap justify-center gap-3">
        <PillButton href="#visit" size="lg">
          Book a free demo
        </PillButton>
        <GhostButton href={site.whatsappHref}>WhatsApp us</GhostButton>
        <span
          aria-hidden="true"
          className="hero-note absolute -top-1.5 left-[calc(50%+250px)] flex rotate-[-6deg] items-end gap-1 text-left font-hand text-2xl leading-[1.15] text-red-ink max-md:hidden"
        >
          <svg width="54" height="40" viewBox="0 0 54 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M52 8C40 2 22 4 12 22" pathLength={1} />
            <path d="M6 14l5 9 9-4" pathLength={1} />
          </svg>
          <span className="hero-note-text">
            the first class
            <br />
            is free!
          </span>
        </span>
      </div>

      <div className="mt-9 inline-flex items-center gap-3.5">
        <span className="flex" aria-hidden="true">
          {avatars.map(({ photo, position }, i) => (
            <Image
              key={photo.src}
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt=""
              sizes="44px"
              className={`size-11 rounded-pill border-[3px] border-white object-cover ${i ? "-ml-3" : ""}`}
              style={{ objectPosition: position }}
            />
          ))}
        </span>
        <span className="text-left text-[15px] leading-[1.35] text-text">
          <strong className="text-[17px] text-ink">500+ children</strong>
          <br />
          taught over 25+ years
        </span>
      </div>
    </section>
  );
}
