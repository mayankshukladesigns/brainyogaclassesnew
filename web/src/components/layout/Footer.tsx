import Image from "next/image";
import Link from "next/link";
import { CookieChoicesButton } from "@/components/analytics/Analytics";
import { socialIcons } from "@/components/icons";
import { classes } from "@/content/classes";
import { footerExplore } from "@/content/nav";
import { site } from "@/content/site";

/*
 * Site footer from the design: brand + socials + brochure, Explore, Classes,
 * Visit us + Talk to us. Bottom line adds Privacy and "Cookie choices"
 * (CLAUDE-CODE-PROMPT §5); the latter only when analytics is set up.
 */
const underlined = "border-b-2 border-coral pb-0.5 font-semibold no-underline";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-lavender-50 px-(--gutter) pt-16 pb-8">
      <div className="mx-auto grid max-w-site grid-cols-[1.35fr_1fr_1fr_1.35fr] gap-10 max-lg:grid-cols-2 max-sm:grid-cols-1">
        <div>
          <Image
            src="/images/logo.webp"
            alt="Brain Yoga"
            width={600}
            height={293}
            sizes="115px"
            className="h-14 w-auto"
          />
          <p className="mt-4 mb-5 text-base leading-[1.6] text-text">{site.blurb}</p>
          <ul className="flex gap-2.5">
            {site.socials.map((s) => {
              const Icon = socialIcons[s.name];
              return (
                <li key={s.name}>
                  <a
                    href={s.href}
                    aria-label={`Brain Yoga on ${s.name}`}
                    className="grid size-11 place-items-center rounded-pill border-2 border-ink text-ink hover:bg-white hover:text-ink"
                  >
                    <Icon size={20} />
                  </a>
                </li>
              );
            })}
          </ul>
          <a href={site.brochureHref} className={`mt-5 inline-block text-base ${underlined}`}>
            Download our brochure (PDF)
          </a>
        </div>

        <div>
          <h2 className="mb-3.5 text-lg font-bold">Explore</h2>
          <nav aria-label="Footer">
            <ul className="grid gap-[9px] text-base">
              {footerExplore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="no-underline hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div>
          <h2 className="mb-3.5 text-lg font-bold">Classes</h2>
          <ul className="grid gap-[9px] text-base">
            {classes.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className="no-underline hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3.5 text-lg font-bold">Visit us</h2>
          <address className="mb-1.5 text-base leading-[1.6] text-text not-italic">
            {site.address.streetAddress}, {site.address.addressLocality}, {site.address.addressRegion}{" "}
            {site.address.postalCode}
          </address>
          <a href={site.mapsHref} className={`text-base ${underlined}`}>
            Open in Google Maps
          </a>
          <h2 className="mt-[26px] mb-3 text-lg font-bold">Talk to us</h2>
          <ul className="grid gap-[9px] text-base">
            <li>
              <a href={site.phoneHref} className="no-underline hover:underline">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.whatsappHref} className="no-underline hover:underline">
                WhatsApp {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all no-underline hover:underline">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-11 flex max-w-site flex-wrap justify-between gap-2 border-t-2 border-ink pt-5 text-[15px] text-text">
        <span>
          © {year} {site.name}. All rights reserved.
        </span>
        <span className="flex flex-wrap gap-x-5 gap-y-2">
          <span>Admissions open all year</span>
          <Link href="/privacy" className="text-text no-underline hover:underline">
            Privacy
          </Link>
          <CookieChoicesButton />
        </span>
      </div>
    </footer>
  );
}
