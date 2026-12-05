import type { Metadata } from "next";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { PageTransition } from "@/components/layout/PageTransition";
import { PillButton } from "@/components/ui/PillButton";
import { SocialRow } from "@/components/ui/SocialRow";
import { galleryMeta } from "@/content/gallery";

/*
 * /gallery (Gallery.dc.html, GalleryStates.dc.html): filters, a masonry grid of
 * photos and videos, the viewer, and a closing "next photo" call to action.
 */
export const metadata: Metadata = {
  title: { absolute: galleryMeta.title },
  description: galleryMeta.description,
  alternates: { canonical: "/gallery" },
  openGraph: { title: galleryMeta.title, description: galleryMeta.description, url: "/gallery" },
};

export default function GalleryPage() {
  const intro = (
    <div>
      <h1 className="m-0 text-[80px] leading-[1.02] font-extrabold tracking-[-2.6px] text-balance max-md:text-[48px] max-md:tracking-[-1.6px] max-sm:text-[40px] max-sm:tracking-[-1.2px]">
        Our gallery
      </h1>
      <p className="mt-5 mb-0 max-w-[560px] text-lead leading-[1.55] text-text max-sm:text-lg">
        Explore moments of active learning, numerical calculations, creative expression, and playful skill development
        inside Brain Yoga Classes.
      </p>
    </div>
  );

  return (
    <PageTransition>
      <div className="px-(--gutter) pt-5">
        <div className="mx-auto max-w-site">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
        </div>
      </div>

      <GalleryExplorer intro={intro} />

      <section className="px-(--gutter) pb-[104px] max-md:pb-20">
        <div className="mx-auto grid max-w-site grid-cols-[1.3fr_1fr] gap-6 max-md:grid-cols-1">
          <div className="relative overflow-hidden rounded-[36px] bg-ink px-12 py-11 text-white max-md:p-8 max-sm:rounded-md max-sm:p-6">
            <span
              aria-hidden="true"
              className="absolute -right-[30px] -bottom-[30px] size-[150px] rounded-pill bg-coral shadow-[inset_-12px_-12px_0_rgba(42,23,68,0.16)]"
            />
            <h2 className="relative m-0 text-[44px] leading-[1.05] font-extrabold tracking-[-1.2px] text-balance max-md:text-[36px] max-sm:text-[30px] max-sm:tracking-[-0.8px]">
              Want your child in the next photo?
            </h2>
            <p className="relative mt-3.5 mb-[26px] max-w-[460px] text-lg leading-[1.55] text-on-dark">
              Start with a free demo class. Admissions are open all year.
            </p>
            <div className="relative">
              <PillButton href="/contact#book-demo" tone="coral">
                Book a free demo
              </PillButton>
            </div>
          </div>
          <div className="rounded-[36px] bg-butter-tint px-10 py-11 max-md:p-8 max-sm:rounded-md max-sm:p-6">
            <h2 className="m-0 text-[30px] font-extrabold tracking-[-0.8px] max-sm:text-[26px]">More every week on Instagram</h2>
            <p className="mt-3 mb-[22px] text-[17px] leading-[1.55] text-text">
              Updates, tips and glimpses inside our classrooms.
            </p>
            <SocialRow />
            <p className="mt-4 mb-0 text-base font-semibold">@the.brainyoga</p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
