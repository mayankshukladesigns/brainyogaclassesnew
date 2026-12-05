import type { Metadata } from "next";
import { FaqExplorer } from "@/components/faqs/FaqExplorer";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { JsonLd } from "@/components/seo/JsonLd";
import { GhostButton } from "@/components/ui/GhostButton";
import { PillButton } from "@/components/ui/PillButton";
import { allFaqs, faqsMeta } from "@/content/faqs";
import { site } from "@/content/site";
import { faqLd, pageMetadata } from "@/lib/seo";

/*
 * /faqs (Faqs.dc.html, FaqsStates.dc.html): search, three tabs, a sidebar to
 * talk to us or apply to teach, and a closing "free demo" panel.
 */
export const metadata: Metadata = pageMetadata({ title: faqsMeta.title, description: faqsMeta.description, path: "/faqs" });

const underlined = "border-b-2 border-coral pb-0.5 no-underline";

export default function FaqsPage() {
  const heroIntro = (
    <div>
      <h1 className="m-0 text-[80px] leading-[1.02] font-extrabold tracking-[-2.6px] text-balance max-md:text-[48px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px]">
        Frequently asked questions
      </h1>
      <p className="mt-5 mb-0 max-w-[520px] text-lead leading-[1.55] text-text max-sm:text-lg">
        Everything you need to know about Brain Yoga Classes: classes, admissions, daycare, and teaching with us.
      </p>
    </div>
  );

  const aside = (
    <aside className="sticky top-6 grid gap-4 max-md:static">
      <div className="rounded-md bg-ink p-[30px] text-white max-sm:p-6">
        <h2 className="m-0 text-[26px] font-extrabold tracking-[-0.5px]">Still have a question?</h2>
        <p className="mt-2 mb-5 text-base leading-[1.55] text-on-dark">
          Talk to us directly. We’re happy to help you choose the right class.
        </p>
        <div className="grid gap-2.5">
          <a
            href={site.whatsappHref}
            className="flex min-h-(--tap) items-center gap-3 rounded-pill bg-whatsapp px-[18px] py-[13px] text-base font-semibold text-white no-underline hover:text-white"
          >
            <WhatsAppIcon size={20} /> WhatsApp us
          </a>
          <a
            href={site.phoneHref}
            className="flex min-h-(--tap) items-center gap-3 rounded-pill bg-coral px-[18px] py-[13px] text-base font-bold text-ink no-underline hover:text-ink"
          >
            <PhoneIcon size={20} /> Call {site.phoneDisplay}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="flex min-h-(--tap) items-center gap-3 rounded-pill border-2 border-white/60 px-[18px] py-3 text-[15px] font-semibold break-all text-white no-underline hover:bg-white/10 hover:text-white"
          >
            <MailIcon size={20} className="flex-none" /> {site.email}
          </a>
        </div>
      </div>
      <div className="rounded-md bg-butter-tint px-[30px] py-7 max-sm:p-6">
        <h2 className="m-0 text-[22px] font-extrabold tracking-[-0.4px]">Want to teach at Brain Yoga?</h2>
        <p className="mt-2 mb-4 text-base leading-[1.55] text-text">
          Calm, patient teachers who enjoy practical, engaging teaching: send us your resume.
        </p>
        <div className="flex flex-wrap gap-4 text-base font-semibold">
          <a href={`mailto:${site.email}?subject=Teaching%20application`} className={underlined}>
            Email your resume
          </a>
          <a href={site.whatsappHref} className={underlined}>
            WhatsApp it
          </a>
        </div>
      </div>
    </aside>
  );

  return (
    <PageTransition>
      <div className="px-(--gutter) pt-5">
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQs" }]} />
        </div>
      </div>
      <FaqExplorer heroIntro={heroIntro} aside={aside} />
      <JsonLd data={faqLd(allFaqs)} />

      <section className="px-(--gutter) pt-24 pb-[104px] max-md:py-20">
        <div className="mx-auto grid max-w-site grid-cols-[1.2fr_1fr] items-center gap-10 rounded-[36px] border-3 border-ink px-[52px] py-12 max-md:grid-cols-1 max-md:p-8 max-sm:rounded-md max-sm:p-6">
          <div>
            <h2 className="m-0 text-[44px] leading-[1.05] font-extrabold tracking-[-1.2px] text-balance max-md:text-[36px] max-sm:text-[30px] max-sm:tracking-[-0.8px]">
              The quickest answer is a free demo class
            </h2>
            <p className="mt-3.5 mb-0 text-lg leading-[1.55] text-text">
              Your child sits in a real class, and you can ask the teacher anything.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-3 max-md:justify-start">
            <PillButton href="/contact#book-demo">Book a free demo</PillButton>
            <GhostButton href="/programs">See all classes</GhostButton>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
