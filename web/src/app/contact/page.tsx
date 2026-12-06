import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { ContactDemoForm } from "@/components/forms/ContactDemoForm";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { GhostButton } from "@/components/ui/GhostButton";
import { Hours } from "@/components/ui/Hours";
import { PillButton } from "@/components/ui/PillButton";
import { SocialRow } from "@/components/ui/SocialRow";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

/*
 * /contact (Contact.dc.html, ContactStates.dc.html). The demo form is at
 * #book-demo, where every "Book a demo" link on the site points.
 */
const title = "Contact & Book a Free Demo Class | Brain Yoga Classes, Raj Nagar Extension";
const description =
  "Ready to begin your child's learning journey? Contact Brain Yoga Classes in Ghaziabad to explore our programs, schedule a visit or enrol today.";

export const metadata: Metadata = pageMetadata({ title: title, description: description, path: "/contact" });

const chips = [
  "One free demo for any program",
  "Small batches, 1:5 teacher–student ratio",
  "Raj Nagar Extension, Ghaziabad",
] as const;

function Way({
  icon,
  label,
  value,
  href,
  note,
  bg,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  note: string;
  bg: string;
}) {
  return (
    <a
      href={href}
      className={`grid min-w-0 grid-cols-[56px_minmax(0,1fr)] items-center gap-4 rounded-sm px-[22px] py-5 text-ink no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-ink motion-reduce:hover:translate-y-0 ${bg}`}
    >
      <span aria-hidden="true" className="grid size-14 place-items-center rounded-pill bg-white">
        {icon}
      </span>
      <span>
        <span className="block text-[15px] text-text">{label}</span>
        <strong className="block text-[21px] tracking-[-0.3px] break-words max-sm:text-lg">{value}</strong>
        <span className="mt-0.5 block text-[14.5px] text-text">{note}</span>
      </span>
    </a>
  );
}

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="px-(--gutter) pt-5 pb-10">
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <h1 className="m-0 max-w-[900px] text-[80px] leading-[1.02] font-extrabold tracking-[-2.6px] text-balance max-md:text-[48px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px]">
            Contact us and book a free demo
          </h1>
          <p className="mt-5 mb-0 max-w-[620px] text-lead leading-[1.55] text-text max-sm:text-lg">
            Book a free demo class or reach out to us on call, WhatsApp or email. We reply within 24 hours.
          </p>
        </div>
      </section>

      <section id="book-demo" aria-labelledby="book-demo-h" className="scroll-mt-6 px-(--gutter) pt-6 pb-24 max-md:pb-20">
        <div className="mx-auto grid max-w-site grid-cols-[1.35fr_1fr] items-start gap-7 max-md:grid-cols-1">
          <div className="rounded-[36px] border-3 border-ink px-11 py-10 max-md:px-7 max-md:py-8 max-sm:rounded-md max-sm:px-5 max-sm:py-6">
            <span aria-hidden="true" className="inline-block rotate-[-3deg] font-hand text-2xl text-red-ink">
              Free, no obligation
            </span>
            <h2
              id="book-demo-h"
              className="mt-1.5 mb-2 text-[40px] leading-[1.05] font-extrabold tracking-[-1px] max-sm:text-[30px] max-sm:tracking-[-0.6px]"
            >
              Book a free demo class
            </h2>
            <p className="mt-0 mb-5 text-[17px] leading-[1.55] text-text">
              Leave your details and we’ll call or WhatsApp you within 24 hours to fix a time that suits your child.
            </p>
            <ul className="m-0 mb-7 flex list-none flex-wrap gap-2 p-0">
              {chips.map((c) => (
                <li key={c} className="rounded-pill bg-lavender-50 px-3.5 py-2 text-[15px] font-semibold">
                  {c}
                </li>
              ))}
            </ul>
            <ContactDemoForm />
          </div>

          <div className="grid gap-3">
            <Way
              icon={<PhoneIcon size={20} />}
              label="Call us"
              value={site.phoneDisplay}
              href={site.phoneHref}
              note="Tap to call from your phone"
              bg="bg-coral-tint"
            />
            <Way
              icon={<WhatsAppIcon size={20} />}
              label="WhatsApp"
              value={site.phoneDisplay}
              href={site.whatsappHref}
              note="Usually the quickest reply"
              bg="bg-mint-tint"
            />
            <Way
              icon={<MailIcon size={20} />}
              label="Email us"
              value={site.email}
              href={`mailto:${site.email}`}
              note="For documents and detailed questions"
              bg="bg-lavender-100"
            />
            <div className="rounded-sm bg-butter-tint px-6 py-[22px]">
              <h2 className="m-0 mb-2 text-lg font-extrabold">Connect with us</h2>
              <p className="mt-0 mb-3.5 text-[15.5px] leading-normal text-text">
                Follow Brain Yoga on social media for updates, tips, and glimpses inside our classrooms!
              </p>
              <SocialRow />
            </div>
          </div>
        </div>
      </section>

      <Section tone="paper" doodles="maths" labelledBy="visit-h" padding="pt-24 pb-[104px] max-md:py-20">
        <div className="grid grid-cols-[1fr_1.3fr] items-center gap-12 max-md:grid-cols-1 max-md:gap-8">
          <div>
            <SectionHeading id="visit-h" size={52}>
              Visit us
            </SectionHeading>
            <address className="my-5 text-[19px] leading-[1.6] not-italic max-sm:text-lg">
              <strong>Brain Yoga Classes</strong>
              <br />
              3BA 610, 6th Floor, Tower 3, River Heights Society
              <br />
              River Heights Rd, Sehani Khurd
              <br />
              Raj Nagar Extension, Ghaziabad
              <br />
              Uttar Pradesh - 201003, India
            </address>
            <p className="mt-0 mb-6 text-base text-text">
              Centre hours:{" "}
              <strong>
                <Hours withClosed />
              </strong>
            </p>
            <div className="flex flex-wrap gap-3">
              <PillButton href={site.mapsHref}>Open in Google Maps</PillButton>
              <GhostButton href={site.whatsappHref}>Message on WhatsApp</GhostButton>
            </div>
          </div>
          <MapEmbed />
        </div>
      </Section>
    </PageTransition>
  );
}
