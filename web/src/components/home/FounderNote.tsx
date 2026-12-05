import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/sections/Reveal";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { photos } from "@/content/images";

/*
 * "A note to parents" (Main.dc.html "FOUNDER NOTE"): taped polaroid of the
 * founder beside her note on lined notebook paper.
 */
export function FounderNote() {
  return (
    <section id="note" className="px-(--gutter) py-(--section-y) max-md:py-20">
      <div className="mx-auto grid max-w-site grid-cols-[400px_1fr] items-center gap-[72px] max-md:grid-cols-1 max-md:gap-12">
        <Reveal className="justify-self-center">
          <figure className="relative m-0 w-[340px] max-w-full rotate-[-3deg] bg-white px-3.5 pt-3.5 pb-[62px] shadow-[0_22px_50px_-24px_rgba(42,23,68,.45)] max-sm:w-[280px]">
            <span
              aria-hidden="true"
              className="absolute -top-4 left-1/2 -ml-[60px] h-[34px] w-[120px] rotate-[4deg] bg-butter/75"
            />
            <Image
              src={photos.founder.src}
              width={photos.founder.width}
              height={photos.founder.height}
              alt={photos.founder.alt}
              sizes="(max-width: 559px) 252px, 312px"
              className="block aspect-square w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-3.5 text-center font-hand text-2xl text-ink">
              Sumaan ma’am
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <SectionHeading className="mb-6">A note to parents</SectionHeading>
          <div className="ruled-paper relative rounded-[6px] py-5 pr-8 pb-6 pl-[76px] shadow-[0_1px_0_#E8E1F2,0_18px_40px_-28px_rgba(42,23,68,.35)] max-sm:pr-5 max-sm:pl-[52px]">
            <span aria-hidden="true" className="absolute inset-y-0 left-[52px] w-0.5 bg-margin-red max-sm:left-9" />
            <p className="m-0 font-hand text-[25px] leading-10 text-ink max-sm:text-[22px]">
              Every child learns differently. Some need more time, some need more practice, some need more patience. At
              Brain Yoga, we teach slowly, correctly and with discipline so that learning stays for life.
            </p>
            <p className="m-0 text-right font-hand text-[25px] leading-10 text-focus max-sm:text-[22px]">
              — Sumaan Rastogi
            </p>
          </div>
          <p className="mt-7 mb-0 max-w-[560px] text-lg leading-[1.6] text-text">
            Sumaan has taught children of every age and level for more than two decades. She started Brain Yoga because
            too many children were studying for hours and still feeling afraid of learning.
          </p>
          <Link
            href="/about"
            className="mt-[18px] inline-block border-b-2 border-coral pb-0.5 text-[17px] font-semibold no-underline"
          >
            Read her story
          </Link>
        </div>
      </div>
    </section>
  );
}
