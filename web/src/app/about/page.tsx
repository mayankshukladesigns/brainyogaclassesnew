import type { Metadata } from "next";
import Image from "next/image";
import { BeadRow, RisingBars, StoryArrow, StudentDots } from "@/components/about/AboutArt";
import { FullStory } from "@/components/about/FullStory";
import { DemoBlock } from "@/components/class-page/DemoBlock";
import { PanelDemoForm } from "@/components/forms/PanelDemoForm";
import { IdeasFlower } from "@/components/illustrations/IdeasFlower";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { Section } from "@/components/sections/Section";
import { Stars } from "@/components/ui/Stars";
import { aboutMeta, aboutReviews, beliefs, focusAreas, promises, whyCards } from "@/content/about";
import { beadBg, beadRing, tintBg, type BeadColour } from "@/content/classes";
import { photos } from "@/content/images";

/*
 * /about (About.dc.html, generators/about2.py): short copy and infographics;
 * the live page's full text sits in "Read our full story" (closed).
 */
export const metadata: Metadata = {
  title: { absolute: aboutMeta.title },
  description: aboutMeta.description,
  alternates: { canonical: "/about" },
  openGraph: { title: aboutMeta.title, description: aboutMeta.description, url: "/about" },
};

const h2 =
  "m-0 text-[52px] leading-[1.05] font-extrabold tracking-[-1.5px] text-balance max-md:text-[40px] max-sm:text-[32px] max-sm:tracking-[-0.8px]";
const ball = "shadow-[inset_-5px_-5px_0_rgba(42,23,68,0.12)] border-2 border-ink rounded-pill";
/** Review colours by position, so neighbours never repeat (about2.py POS / INI_BG). */
const reviewColours: readonly BeadColour[] = ["lavender", "butter", "mint", "sky", "mint", "coral", "lavender", "butter"];
const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

const stats = [
  { num: "1:5", label: "one teacher for every five students", bg: "bg-lavender-tint", visual: <BeadRow count={6} colour="lavender" size={22} gap={5} first="coral" /> },
  { num: "25+", label: "years’ experience among our instructors", bg: "bg-butter-tint", visual: <RisingBars /> },
  { num: "500+", label: "students mentored (each dot is ten)", bg: "bg-mint-tint", visual: <StudentDots /> },
  { num: "10+", label: "skill development programs", bg: "bg-coral-tint", visual: <BeadRow count={10} colour="coral" size={16} gap={3} /> },
] as const;

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="px-(--gutter) pt-5 pb-[88px] max-md:pb-16">
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
          <div className="grid grid-cols-[1.1fr_1fr] items-center gap-14 max-md:grid-cols-1 max-md:gap-10">
            <div>
              <h1 className="m-0 text-[80px] leading-[1.02] font-extrabold tracking-[-2.6px] text-balance max-md:text-[48px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px]">
                The story behind Brain Yoga
              </h1>
              <p className="mt-[22px] mb-0 max-w-[500px] text-lead leading-[1.55] text-text max-sm:text-lg">
                The story, ideology and people behind a learning centre for children in Raj Nagar Extension, Ghaziabad.
              </p>
              <figure className="mt-8 mb-0 ml-0 max-w-[500px] border-l-4 border-coral py-1 pl-5">
                <blockquote className="m-0">
                  <p className="m-0 font-hand text-[28px] leading-[1.3] text-ink max-sm:text-2xl">
                    “The best learning happens when children don’t even realize they’re being taught.”
                  </p>
                </blockquote>
                <figcaption className="mt-2 text-base text-text">Sumaan Rastogi, Founder</figcaption>
              </figure>
            </div>
            <div className="relative h-[500px] max-md:mx-auto max-md:h-[460px] max-md:w-full max-md:max-w-[480px] max-sm:h-[380px]">
              <div className="absolute top-0 right-0 aspect-[1/1.05] w-[78%] overflow-hidden rounded-[36px] border-6 border-lavender max-sm:rounded-md max-sm:border-4">
                <Image
                  src="/images/gallery/our-story.webp"
                  width={1200}
                  height={1293}
                  alt="The founder teaching young children with learning materials at Brain Yoga"
                  sizes="(max-width: 899px) 78vw, 420px"
                  priority
                  className="block size-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 w-[52%] rotate-[-5deg] bg-white px-2.5 pt-2.5 pb-10 shadow-[0_22px_40px_-24px_rgba(42,23,68,0.55)] max-sm:pb-8">
                <Image
                  src={photos.selfie.src}
                  width={photos.selfie.width}
                  height={photos.selfie.height}
                  alt="A happy group selfie of children with their teacher"
                  sizes="(max-width: 899px) 50vw, 280px"
                  className="block aspect-[4/3] w-full object-cover"
                />
                <span className="absolute bottom-2 left-3.5 font-hand text-[21px] max-sm:bottom-1 max-sm:text-lg">
                  our Brain Yoga family
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our story, in 30 seconds */}
      <section aria-labelledby="story-h" className="px-(--gutter) pb-24 max-md:pb-20">
        <div className="mx-auto max-w-site">
          <h2 id="story-h" className={`${h2} mb-8`}>
            Our story, in 30 seconds
          </h2>
          <ol className="m-0 grid list-none grid-cols-[1fr_64px_1fr_64px_1fr] items-stretch p-0 max-md:grid-cols-1 max-md:gap-3">
            <li className="grid content-between gap-[18px] rounded-md bg-ink px-7 py-[30px] text-white">
              <span className="text-[15px] text-on-dark">It started with a question</span>
              <span className="font-hand text-[25px] leading-[1.3] text-butter">
                Why do children study every day, yet stay confused, distracted and afraid of learning?
              </span>
              <span className="text-[14.5px] text-on-dark">Sumaan Rastogi, our founder</span>
            </li>
            <li aria-hidden="true" className="grid place-items-center max-md:h-12 max-md:rotate-90">
              <StoryArrow />
            </li>
            <li className="grid content-between gap-[18px] rounded-md border-3 border-ink bg-white px-7 py-[30px]">
              <span className="text-[15px] text-muted">So she built</span>
              <strong className="text-[26px] leading-[1.2] tracking-[-0.5px]">A different kind of classroom</strong>
              <span className="text-[16.5px] leading-normal text-text">
                A customised, open learning space for every child and adult, where learning is never limited to textbooks.
              </span>
            </li>
            <li aria-hidden="true" className="grid place-items-center max-md:h-12 max-md:rotate-90">
              <StoryArrow />
            </li>
            <li className="grid content-between gap-[18px] rounded-md bg-lavender px-7 py-[30px]">
              <span className="text-[15px]">Where children</span>
              <strong className="text-[26px] leading-[1.2] tracking-[-0.5px]">Enjoy learning again</strong>
              <span className="text-[16.5px] leading-normal">
                They ask questions, try their own ideas and practise with real activities, with personal attention.
              </span>
            </li>
          </ol>
          <div className="mt-12 grid grid-cols-[260px_1fr] items-center gap-10 border-t-2 border-ink pt-8 max-md:grid-cols-1 max-md:gap-6">
            <h3 className="m-0 text-[26px] leading-[1.15] font-extrabold tracking-[-0.5px]">What we build in every child</h3>
            <ul className="m-0 grid list-none grid-cols-4 gap-5 p-0 max-lg:grid-cols-2 max-sm:grid-cols-1">
              {focusAreas.map((f) => (
                <li key={f.title} className="grid grid-cols-[44px_1fr] items-center gap-3.5">
                  <span aria-hidden="true" className={`size-11 ${ball} ${beadBg[f.colour]}`} />
                  <span>
                    <strong className="block text-xl tracking-[-0.3px]">{f.title}</strong>
                    <span className="text-[15.5px] text-text">{f.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Ideology */}
      <Section
        tone="paper"
        doodles="maths"
        labelledBy="ideology-h"
        padding="py-24 max-md:py-20"
        innerClassName="grid grid-cols-2 items-center gap-14 max-md:grid-cols-1 max-md:gap-10"
      >
        <div>
          <h2 id="ideology-h" className={h2}>
            Learning for life, not just for exams
          </h2>
          <p className="mt-[18px] mb-[26px] text-[19px] leading-[1.6] text-[#3E3352] max-sm:text-lg">
            Our ideology comes from years of watching how childhood has changed.
          </p>
          <div className="grid grid-cols-2 gap-3.5 max-sm:grid-cols-1">
            <div className="rounded-[24px] bg-white px-6 py-[22px]">
              <p className="mt-0 mb-2 font-hand text-2xl text-[#2E9E6B]">Earlier, children…</p>
              <ul className="m-0 grid list-none gap-1.5 p-0 text-[16.5px]">
                <li>played outside</li>
                <li>talked to friends</li>
                <li>observed nature</li>
                <li>learnt from everyday life</li>
              </ul>
            </div>
            <div className="rounded-[24px] bg-white px-6 py-[22px]">
              <p className="mt-0 mb-2 font-hand text-2xl text-red-ink">Now, children…</p>
              <ul className="m-0 grid list-none gap-1.5 p-0 text-[16.5px]">
                <li>grow up with screens</li>
                <li>look for shortcuts</li>
                <li>want ready-made answers</li>
                <li>lose patience in learning</li>
              </ul>
            </div>
          </div>
          <p className="mt-7 mb-3.5 text-[19px] leading-normal font-semibold max-sm:text-lg">
            So we help children understand how things actually work, instead of only memorising what is written, through:
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {["Group activities", "Creative tasks", "Storytelling", "Debates", "Quizzes", "Discussions"].map((a) => (
              <li key={a} className="rounded-pill bg-white px-[15px] py-2 text-[15.5px] font-semibold">
                {a}
              </li>
            ))}
          </ul>
        </div>
        <figure className="m-0">
          <IdeasFlower className="mx-auto block h-auto w-full max-w-[480px]" />
          <figcaption className="mt-2.5 text-center text-base text-text">The six ideas behind every class</figcaption>
        </figure>
      </Section>

      {/* Founder */}
      <section id="founder" aria-labelledby="founder-h" className="px-(--gutter) py-(--section-y) max-md:py-20">
        <div className="mx-auto grid max-w-site grid-cols-[380px_1fr] items-center gap-16 max-md:grid-cols-1 max-md:gap-12">
          <div className="relative rotate-[-2deg] bg-white px-3 pt-3 pb-14 shadow-[0_26px_50px_-28px_rgba(42,23,68,0.55)] max-md:mx-auto max-md:w-full max-md:max-w-[380px]">
            <span
              aria-hidden="true"
              className="absolute -top-3.5 left-1/2 h-[30px] w-[110px] -translate-x-1/2 rotate-3 bg-[rgba(255,210,94,0.75)]"
            />
            <Image
              src={photos.founder.src}
              width={photos.founder.width}
              height={photos.founder.height}
              alt={photos.founder.alt}
              sizes="(max-width: 899px) 90vw, 360px"
              className="block aspect-square w-full object-cover"
            />
            <span className="absolute bottom-3 left-[18px] font-hand text-[26px]">Sumaan ma’am</span>
          </div>
          <div className="min-w-0">
            <p className="mt-0 mb-1 text-[17px] text-text">Meet the founder</p>
            <h2 id="founder-h" className={h2}>
              Sumaan Rastogi
            </h2>
            <p className="mt-3 mb-6 max-w-[600px] text-[19px] leading-normal text-[#3E3352] max-sm:text-lg">
              More than two decades of teaching students of every age and level taught her one thing: every child needs a
              different approach.
            </p>
            <div className="relative max-w-[620px] rounded-[6px] bg-[#FFFEFA] bg-[repeating-linear-gradient(#FFFEFA_0_45px,#CFE0F5_45px_46px)] pr-6 pl-[70px] shadow-[0_1px_0_#E8E1F2,0_18px_40px_-28px_rgba(42,23,68,0.35)] max-sm:pr-4 max-sm:pl-14">
              <span aria-hidden="true" className="absolute top-0 bottom-0 left-[50px] w-0.5 bg-[#F2A3A3] max-sm:left-10" />
              <p className="m-0 text-[15px] leading-[46px] text-muted">What she believes</p>
              <ul className="m-0 list-none p-0 font-hand text-[22px] leading-[46px] max-sm:text-lg max-sm:leading-[46px]">
                {beliefs.map((b) => (
                  <li key={b} className="relative">
                    <span aria-hidden="true" className="absolute -left-[42px] font-bold text-red-ink max-sm:-left-9">
                      ✓
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-[26px] mb-0 max-w-[600px] font-hand text-[25px] leading-[1.35] text-red-ink max-sm:text-[22px]">
              “Every student should get the opportunity to learn comfortably, without fear or pressure.”
            </p>
            <p className="mt-4 mb-0 max-w-[600px] text-[16.5px] leading-normal text-text">
              <strong className="text-ink">Her vision:</strong> a wider learning space where education connects with
              creativity, nature and real experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Why parents choose us */}
      <Section tone="paper" doodles="form" labelledBy="why-h" padding="py-24 max-md:py-20">
        <div className="mb-9 grid grid-cols-2 items-end gap-14 max-md:grid-cols-1 max-md:gap-4">
          <h2 id="why-h" className={h2}>
            Why parents choose us
          </h2>
          <p className="m-0 text-lg leading-[1.6] text-[#3E3352]">
            Every learning centre makes the same promises. We start somewhere else: with how your child learns and what
            they love.
          </p>
        </div>
        <ul className="m-0 grid list-none grid-cols-4 gap-4 p-0 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {stats.map((s) => (
            <li key={s.num} className={`grid content-start gap-3.5 rounded-md px-[26px] pt-[26px] pb-6 ${s.bg}`}>
              <strong className="text-[52px] leading-none font-extrabold tracking-[-1.6px]">{s.num}</strong>
              <div className="flex min-h-11 items-center">{s.visual}</div>
              <span className="text-[17px] leading-[1.45] font-semibold">{s.label}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-4 mb-0 grid list-none grid-cols-3 gap-4 p-0 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {whyCards.map((w) => (
            <li key={w.title} className="grid content-start gap-2.5 rounded-[26px] bg-white px-6 pt-6 pb-[26px]">
              <span aria-hidden="true" className={`size-9 ${ball} ${beadBg[w.colour]}`} />
              <strong className="text-[22px] leading-[1.15] tracking-[-0.4px]">{w.title}</strong>
              <span className="text-base leading-[1.55] text-text">{w.text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <strong className="mr-1.5 text-lg">Every child also gets:</strong>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {promises.map((p) => (
              <li key={p} className="rounded-pill border-2 border-ink bg-white px-[15px] py-2 text-[15.5px] font-semibold">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* In parents' words */}
      <section aria-labelledby="parents-h" className="px-(--gutter) pt-(--section-y) pb-[72px] max-md:pt-20">
        <div className="mx-auto max-w-site">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <h2 id="parents-h" className={h2}>
              In parents’ words
            </h2>
            <p className="m-0 flex items-center gap-3 text-[17px] font-semibold">
              <Stars size={16} />
              Every review here: 5 out of 5
            </p>
          </div>
          <div className="grid grid-cols-4 items-stretch gap-x-[18px] gap-y-7 max-lg:grid-cols-2 max-[620px]:grid-cols-1">
            {aboutReviews.map((r, i) => {
              const c = reviewColours[i];
              return (
                <figure key={r.name} className="m-0 flex flex-col gap-3">
                  <blockquote
                    className={`m-0 flex flex-1 flex-col rounded-[26px_26px_26px_6px] px-[22px] pt-[22px] pb-6 text-[16.5px] leading-normal font-medium ${tintBg[c]} ${beadRing[c]}`}
                  >
                    <div className="mb-2.5">
                      <Stars size={16} />
                    </div>
                    <p className="m-0">{r.quote}</p>
                  </blockquote>
                  <figcaption className="ml-1 flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`grid size-9 flex-none place-items-center rounded-pill border-2 border-ink text-[13px] font-extrabold ${beadBg[c]}`}
                    >
                      {initials(r.name)}
                    </span>
                    <span className="text-[14.5px] leading-[1.3] text-text">
                      <strong className="block text-[15.5px] text-ink">{r.name}</strong>
                      {r.role}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <FullStory />

      <DemoBlock heading="See it for yourself: book a free demo" form={<PanelDemoForm />} />
    </PageTransition>
  );
}
