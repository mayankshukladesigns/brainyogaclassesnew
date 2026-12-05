import { Review } from "@/components/sections/Review";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { homeReviews } from "@/content/home";

/* "What parents notice at home" (Main.dc.html "PARENTS"): three staggered reviews. */
export function ParentReviews() {
  const [first, second, third] = homeReviews;
  return (
    <Section tone="paper" doodles="words" padding="py-24 max-md:py-20" labelledBy="parents-h">
      <SectionHeading id="parents-h" className="mb-10 max-w-[620px]">
        What parents notice at home
      </SectionHeading>
      <div className="grid grid-cols-[1.15fr_1fr] items-start gap-x-10 gap-y-7 max-md:grid-cols-1">
        {first && <Review {...first} />}
        {second && <Review {...second} size="md" tail="right" className="mt-14 max-md:mt-0" />}
        {third && <Review {...third} size="md" className="col-span-full max-w-[760px] justify-self-center" />}
      </div>
    </Section>
  );
}
