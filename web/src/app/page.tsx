import type { Metadata } from "next";
import { AbacusBand } from "@/components/home/AbacusBand";
import { ClassBento } from "@/components/home/ClassBento";
import { Classroom } from "@/components/home/Classroom";
import { DaycareBand } from "@/components/home/DaycareBand";
import { FounderNote } from "@/components/home/FounderNote";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { ParentReviews } from "@/components/home/ParentReviews";
import { StartSection } from "@/components/home/StartSection";
import { PageTransition } from "@/components/layout/PageTransition";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

/* Homepage (design-handoff/pages/Main.dc.html). No prices here. */
export const metadata: Metadata = pageMetadata({ title: site.defaultTitle, description: site.defaultDescription, path: "/" });

export default function Home() {
  return (
    <PageTransition>
      <HomeIntro />
      <HomeHero />
      <AbacusBand />
      <ClassBento />
      <FounderNote />
      <Classroom />
      <ParentReviews />
      <DaycareBand />
      <HomeFaq />
      <StartSection />
    </PageTransition>
  );
}
