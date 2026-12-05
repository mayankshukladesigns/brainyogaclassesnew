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

/* Homepage (design-handoff/pages/Main.dc.html). No prices here. */
export const metadata: Metadata = {
  title: { absolute: site.defaultTitle },
  description: site.defaultDescription,
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: site.defaultTitle, description: site.defaultDescription },
};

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
