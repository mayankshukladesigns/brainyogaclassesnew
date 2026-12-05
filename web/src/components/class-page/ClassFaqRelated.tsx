import Link from "next/link";
import { RelatedClassCard } from "@/components/sections/RelatedClassCard";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { Accordion } from "@/components/ui/Accordion";
import type { ClassPage } from "@/content/class-pages";
import { faqLd } from "@/lib/seo";

/* "Questions parents ask" beside "Parents also choose" (three related classes). */
export function ClassFaqRelated({ page }: { page: ClassPage }) {
  return (
    <section className="px-(--gutter) pb-(--section-y) max-md:pb-20">
      <div className="mx-auto grid max-w-site grid-cols-[1.2fr_1fr] items-start gap-16 max-md:grid-cols-1 max-md:gap-14">
        <div>
          <SectionHeading size={44} className="mb-6">
            Questions parents ask
          </SectionHeading>
          <Accordion items={page.faqs} />
          <JsonLd data={faqLd(page.faqs)} />
        </div>
        <div>
          <SectionHeading size={44} className="mb-6">
            Parents also choose
          </SectionHeading>
          <div className="grid gap-3.5">
            {page.related.map((k) => (
              <RelatedClassCard key={k} k={k} />
            ))}
            <Link
              href="/programs"
              className="mt-1.5 justify-self-start border-b-[3px] border-coral pb-0.5 text-[17px] font-bold no-underline"
            >
              See all 10 classes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
