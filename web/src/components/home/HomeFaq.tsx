import { SectionHeading } from "@/components/sections/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import { homeFaqs } from "@/content/home";
import { site } from "@/content/site";
import { faqLd } from "@/lib/seo";

/* "Questions parents ask us" (Main.dc.html "FAQ"), with its FAQPage JSON-LD. */
export function HomeFaq() {
  return (
    <section aria-labelledby="faq-h" className="px-(--gutter) pt-(--section-y) max-md:pt-20">
      <div className="mx-auto grid max-w-site grid-cols-[1fr_1.5fr] items-start gap-14 max-md:grid-cols-1 max-md:gap-8">
        <div>
          <SectionHeading id="faq-h">Questions parents ask us</SectionHeading>
          <p className="mt-4 mb-0 text-lg leading-[1.55] text-text">
            Still unsure about something?{" "}
            <a href={site.whatsappHref} className="font-semibold">
              Send us a message on WhatsApp
            </a>{" "}
            and we’ll reply.
          </p>
        </div>
        <Accordion items={homeFaqs} />
        <JsonLd data={faqLd(homeFaqs)} />
      </div>
    </section>
  );
}
