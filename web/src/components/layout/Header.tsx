import Image from "next/image";
import Link from "next/link";
import { HeaderCta } from "./HeaderCta";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

/*
 * Site header (every page): logo, 9 links, language switch, "Book a free demo" pill.
 * Under 1180px the links collapse into the menu button; under 560px the CTA moves
 * into the menu. The header keeps its place during page transitions
 * (view-transition-name: site-header, see globals.css).
 */
export function Header() {
  return (
    <header className="site-header flex items-center gap-5 px-10 py-[18px] max-sm:gap-2.5 max-sm:px-[18px] max-sm:py-3.5">
      <Link href="/" aria-label="Brain Yoga Classes home" className="flex-none">
        <Image
          src="/images/logo.webp"
          alt="Brain Yoga"
          width={600}
          height={293}
          sizes="107px"
          loading="eager"
          className="block h-[52px] w-auto"
        />
      </Link>
      <NavLinks />
      <div className="ml-auto flex items-center gap-5 max-sm:gap-2.5 xl:ml-0">
        <LanguageSwitch />
        <HeaderCta />
        <MobileMenu />
      </div>
    </header>
  );
}
