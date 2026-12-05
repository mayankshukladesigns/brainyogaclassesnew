import { classPaths } from "./classes";

export type NavItem = { href: string; label: string };

/** Header links, in the design's order. */
export const mainNav: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/admissions", label: "Admissions" },
  { href: "/faqs", label: "FAQs" },
  { href: "/gallery", label: "Gallery" },
  { href: "/workshops", label: "Workshops" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

/** Footer "Explore" column: the header links plus Daycare. */
export const footerExplore: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/daycare", label: "Daycare" },
  { href: "/admissions", label: "Admissions" },
  { href: "/faqs", label: "FAQs" },
  { href: "/gallery", label: "Gallery" },
  { href: "/workshops", label: "Workshops" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact" },
];

/**
 * Which header link is "current" for a path. From the designs: class pages and
 * Daycare highlight Programs; blog articles highlight Blogs.
 */
export function activeNavHref(pathname: string): string | null {
  if (pathname === "/daycare" || classPaths.includes(pathname)) return "/programs";
  if (pathname.startsWith("/blog-")) return "/blogs";
  return mainNav.some((item) => item.href === pathname) ? pathname : null;
}

/**
 * Where "Book a free demo" in the header goes: the nearest form on the page
 * (from the designs), otherwise the contact page's demo form.
 */
export function demoHref(pathname: string): string {
  if (pathname === "/") return "#visit";
  if (pathname === "/daycare" || pathname === "/about" || classPaths.includes(pathname)) return "#book";
  if (pathname === "/admissions") return "#apply";
  if (pathname === "/contact") return "#book-demo";
  return "/contact#book-demo";
}
