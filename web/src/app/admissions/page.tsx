import type { Metadata } from "next";
import Image from "next/image";
import { AdmissionForm } from "@/components/forms/AdmissionForm";
import { ArrowUpRight } from "@/components/icons";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { TicketStrip } from "@/components/sections/TicketStrip";
import { Accordion } from "@/components/ui/Accordion";
import { GhostButton } from "@/components/ui/GhostButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { photos } from "@/content/images";
import { site } from "@/content/site";
import { faqLd, pageMetadata } from "@/lib/seo";

/*
 * /admissions (Admissions.dc.html, AdmissionsStates.dc.html). The form is at
 * #apply (the header CTA's target here). No prices.
 */
const title = "Admissions | Brain Yoga Classes, Raj Nagar Extension";
const description =
  "Open the door to better learning and brighter opportunities. Enrol your child in Brain Yoga Classes and help them build skills that support success in school and beyond.";

export const metadata: Metadata = pageMetadata({ title: title, description: description, path: "/admissions" });

const journey = [
  { title: "Fill in the form", text: "Tell us about your child. It takes about 3 minutes.", bg: "bg-coral" },
  { title: "We call you back", text: "Within 24 hours, by call or WhatsApp.", bg: "bg-lavender" },
  { title: "Free demo class", text: "Your child sits in a real class with us.", bg: "bg-butter" },
  { title: "Pick a class and batch", text: "Choose a timing that fits around school.", bg: "bg-mint" },
] as const;

const facts = [
  { label: "Who can join", value: "Children aged 4 and up" },
  { label: "When", value: "All year, subject to seats" },
  { label: "Where", value: "At our centre, in Hindi and English" },
  { label: "First class", value: "A free demo, every program" },
] as const;

const asks = [
  { text: "Your child’s name, age, class and school", bg: "bg-coral" },
  { text: "What you’d like to improve", bg: "bg-lavender" },
  { text: "The classes you’re interested in", bg: "bg-butter" },
  { text: "Your phone number and email", bg: "bg-mint" },
] as const;

const faqs = [
  { q: "Which age group can join Brain Yoga Classes?", a: "Children aged 4 years and above can enroll in Brain Yoga Classes programmes." },
  {
    q: "Do you accept admissions throughout the year?",
    a: "Yes. We are open for admissions throughout the year, depending on seat availability in each batch.",
  },
  {
    q: "How can I take admission?",
    a: `Fill in the form on this page, visit our centre, call or WhatsApp ${site.phoneDisplay}, or email ${site.email}.`,
  },
  { q: "Do you provide a demo class before admission?", a: "Yes, one free demo class is available for all programs." },
  {
    q: "Can I choose my batch timing?",
    a: "Yes, you can choose a timing depending on seat availability. Each program has different timings so students can join according to their school schedule.",
  },
  {
    q: "Can my child join more than one course?",
    a: "Yes, students can join multiple classes like tuition, abacus or handwriting together.",
  },
] as const;

const underlined = "border-b-2 border-coral pb-0.5 no-underline";

export default function AdmissionsPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="px-(--gutter) pt-5 pb-[72px] max-sm:pb-14">
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Admissions" }]} />
          <div className="grid grid-cols-[1.15fr_1fr] items-center gap-14 max-md:grid-cols-1 max-md:gap-10">
            <div>
              <h1 className="m-0 text-[80px] leading-[1.02] font-extrabold tracking-[-2.5px] text-balance max-md:text-[48px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px]">
                Admissions are open all year
              </h1>
              <p className="mt-[22px] mb-0 max-w-[540px] text-lead leading-[1.55] text-text max-sm:text-lg">
                Take the first step towards a better learning experience for your child. Fill in a short form, bring your
                child for a free demo class, then choose the class and batch that suit you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#apply"
                  className="group inline-flex min-h-(--tap) items-center gap-3 rounded-pill bg-ink py-2.5 pr-2.5 pl-[26px] text-[17px] font-semibold text-white no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-white motion-reduce:hover:translate-y-0"
                >
                  Start the application
                  <span className="grid size-10 place-items-center rounded-pill bg-coral text-ink transition-transform duration-200 ease-soft group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </span>
                </a>
                <GhostButton href={site.whatsappHref}>Ask on WhatsApp</GhostButton>
              </div>
              <span
                aria-hidden="true"
                className="mt-[18px] ml-[18px] inline-flex rotate-[-3deg] items-center gap-1.5 font-hand text-[22px] text-red-ink"
              >
                <svg width="40" height="30" viewBox="0 0 54 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M50 34C38 38 20 34 12 16" />
                  <path d="M6 22l5-9 9 4" />
                </svg>
                takes about 3 minutes
              </span>
            </div>

            <div className="rounded-lg border-3 border-ink bg-[#FBF8FF] px-8 pt-8 pb-7 max-sm:rounded-md max-sm:px-5 max-sm:py-6">
              <h2 className="mt-0 mb-[22px] text-[26px] font-extrabold tracking-[-0.5px] max-sm:text-[23px]">
                Your admission, step by step
              </h2>
              <ol className="relative m-0 grid list-none gap-[22px] p-0">
                <span aria-hidden="true" className="absolute top-5 bottom-5 left-[21px] w-[3px] rounded-[2px] bg-ink" />
                {journey.map((j, i) => (
                  <li key={j.title} className="relative grid grid-cols-[44px_1fr] items-start gap-4">
                    <span
                      aria-hidden="true"
                      className={`grid size-11 place-items-center rounded-pill text-[19px] font-extrabold shadow-bead ${j.bg}`}
                    >
                      {i + 1}
                    </span>
                    <span>
                      <strong className="block text-xl">
                        <span className="sr-only">Step {i + 1}: </span>
                        {j.title}
                      </strong>
                      <span className="text-base text-text">{j.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <TicketStrip items={facts} className="mt-14 max-sm:mt-10" />
        </div>
      </section>

      {/* Application */}
      <section
        id="apply"
        aria-labelledby="apply-h"
        className="scroll-mt-6 bg-lavender-50 px-(--gutter) py-24 max-md:py-20 max-sm:py-14"
      >
        <div className="mx-auto max-w-site">
          <SectionHeading id="apply-h" size={56}>
            Application form
          </SectionHeading>
          <p className="mt-3.5 mb-10 max-w-[620px] text-[19px] leading-[1.55] text-text max-sm:text-lg">
            Four short steps. Not ready to apply yet? Switch to a free demo booking instead.
          </p>
          <div className="grid grid-cols-[1fr_1.75fr] items-start gap-8 max-md:grid-cols-1">
            <aside className="grid gap-4 max-md:order-2">
              <div className="rounded-md bg-ink p-7 text-white">
                <h3 className="m-0 text-2xl font-bold tracking-[-0.4px]">Need help with the form?</h3>
                <p className="mt-2 mb-5 text-base leading-[1.55] text-on-dark">
                  Call or WhatsApp us and we’ll fill it in with you.
                </p>
                <div className="grid gap-2.5">
                  <a
                    href={site.phoneHref}
                    className="flex min-h-(--tap) items-center justify-center rounded-pill bg-coral px-[18px] py-3 text-base font-bold text-ink no-underline hover:text-ink"
                  >
                    Call {site.phoneDisplay}
                  </a>
                  <a
                    href={site.whatsappHref}
                    className="flex min-h-(--tap) items-center justify-center rounded-pill border-2 border-white px-[18px] py-[11px] text-base font-semibold text-white no-underline hover:bg-white/10 hover:text-white"
                  >
                    WhatsApp us
                  </a>
                </div>
              </div>
              <div className="rounded-md bg-white p-7">
                <h3 className="mt-0 mb-3.5 text-xl font-bold">What we’ll ask</h3>
                <ul className="m-0 grid list-none gap-3 p-0 text-base text-text">
                  {asks.map((a) => (
                    <li key={a.text} className="flex items-start gap-3">
                      <span aria-hidden="true" className={`mt-1 size-3.5 flex-none rounded-pill ${a.bg}`} />
                      {a.text}
                    </li>
                  ))}
                </ul>
                <p className="mt-[18px] mb-0 border-t border-field-border pt-4 text-[14.5px] leading-normal text-muted">
                  Your details are only used to contact you about admission.
                </p>
              </div>
            </aside>
            <AdmissionForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="px-(--gutter) py-[104px] max-md:py-20">
        <div className="mx-auto grid max-w-site grid-cols-[1fr_1.5fr] items-start gap-14 max-md:grid-cols-1 max-md:gap-8">
          <div>
            <SectionHeading id="faq-h" size={52}>
              Admission questions
            </SectionHeading>
            <p className="mt-4 mb-0 text-lg leading-[1.55] text-text">
              Anything else on your mind?{" "}
              <a href={site.whatsappHref} className="font-semibold">
                WhatsApp us
              </a>{" "}
              and we’ll reply.
            </p>
          </div>
          <Accordion items={faqs} />
          <JsonLd data={faqLd(faqs)} />
        </div>
      </section>

      {/* Visit */}
      <section aria-labelledby="visit-h" className="px-(--gutter) pb-[104px] max-md:pb-20">
        <div className="mx-auto grid max-w-site grid-cols-[380px_1fr] items-center gap-14 max-md:grid-cols-1 max-md:gap-8">
          <div className="aspect-[4/5] overflow-hidden rounded-[999px_999px_32px_32px] border-[6px] border-mint max-md:max-w-[380px]">
            <Image
              src={photos.abacusClass.src}
              width={photos.abacusClass.width}
              height={photos.abacusClass.height}
              alt={photos.abacusClass.alt}
              sizes="(max-width: 899px) 90vw, 380px"
              className="size-full object-cover"
            />
          </div>
          <div>
            <SectionHeading id="visit-h" size={52}>
              Prefer to come in person?
            </SectionHeading>
            <p className="mt-4 mb-6 max-w-[520px] text-[19px] leading-[1.55] text-text max-sm:text-lg">
              Walk in to see the classroom and ask your questions before you decide.
            </p>
            <address className="mt-0 mb-3.5 text-lg leading-[1.6] not-italic">
              <strong>Brain Yoga Classes</strong>
              <br />
              3BA 610, 6th Floor, Tower 3, River Heights Society,
              <br />
              River Heights Road, Raj Nagar Extension, Ghaziabad 201003
            </address>
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-[17px] font-semibold">
              <a href={site.mapsHref} className={underlined}>
                Open in Google Maps
              </a>
              <a href={site.phoneHref} className={underlined}>
                {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className={`${underlined} break-all`}>
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
