import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClassDetails } from "@/components/class-page/ClassDetails";
import { ClassFaqRelated } from "@/components/class-page/ClassFaqRelated";
import { ClassGains } from "@/components/class-page/ClassGains";
import { ClassHero } from "@/components/class-page/ClassHero";
import { ClassHowItWorks } from "@/components/class-page/ClassHowItWorks";
import { DemoBlock } from "@/components/class-page/DemoBlock";
import { FullArticle } from "@/components/class-page/FullArticle";
import { PageTransition } from "@/components/layout/PageTransition";
import { classArticles } from "@/content/class-articles";
import { classPages } from "@/content/class-pages";
import { classes } from "@/content/classes";

/*
 * The 10 class pages, one template, at the live site's URLs
 * (/abacus-classes, /vedic-maths-classes, …). All built at build time;
 * any other single-segment path is a 404 (dynamicParams = false).
 * Static routes such as /programs or /daycare always win over this one.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return classes.map((c) => ({ classSlug: c.slug }));
}

function findClass(slug: string) {
  return classes.find((c) => c.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/[classSlug]">): Promise<Metadata> {
  const { classSlug } = await params;
  const c = findClass(classSlug);
  if (!c) return {};
  const page = classPages[c.key];
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: `/${c.slug}` },
    openGraph: { title: page.title, description: page.description, url: `/${c.slug}` },
  };
}

export default async function ClassPageRoute({ params }: PageProps<"/[classSlug]">) {
  const { classSlug } = await params;
  const c = findClass(classSlug);
  if (!c) notFound();
  const page = classPages[c.key];

  return (
    <PageTransition>
      <ClassHero page={page} />
      <ClassHowItWorks page={page} />
      <ClassGains page={page} />
      <ClassDetails page={page} />
      <DemoBlock heading={`Book a free ${c.name} demo`} program={c.key} programName={c.name} colour={c.colour} />
      <ClassFaqRelated page={page} />
      <FullArticle title={page.more.title} subtitle={page.more.subtitle} blocks={classArticles[c.key]} />
    </PageTransition>
  );
}
