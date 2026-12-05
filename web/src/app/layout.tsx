import type { Metadata, Viewport } from "next";
import { Analytics } from "@/components/analytics/Analytics";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { MotionProvider } from "@/components/MotionProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { fontVariables } from "@/lib/fonts";
import { CONSENT_KEY, GA_ID } from "@/lib/analytics";
import { ogImage, organizationLd } from "@/lib/seo";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.defaultDescription,
  // Pages replace these with their own (src/lib/seo.ts pageMetadata); kept here as a fallback.
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", images: [ogImage.url] },
};

export const viewport: Viewport = {
  themeColor: "#2A1744",
};

/*
 * Runs before the first paint (render-blocking, ~300 bytes) and only adds classes
 * to <html>:
 * - whether the homepage intro plays (sessionStorage in this tab; HomeIntro.tsx
 *   records that it was seen);
 * - `consent-ask` when analytics is set up and no consent choice is stored yet
 *   (localStorage; see Analytics.tsx), so the consent card paints with the page.
 * Allowed by the CSP's script-src 'unsafe-inline' (see SECURITY.md).
 */
const introScript =
  'try{var d=document.documentElement;if(sessionStorage.getItem("by-intro"))d.classList.add("intro-seen");else if(location.pathname==="/")d.classList.add("intro-play")}catch(e){}' +
  (GA_ID
    ? `try{if(!localStorage.getItem(${JSON.stringify(CONSENT_KEY)}))document.documentElement.classList.add("consent-ask")}catch(e){}`
    : "");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: introScript may add a class to <html> before React hydrates.
    <html lang="en-IN" className={fontVariables} suppressHydrationWarning>
      <head>
        <script>{introScript}</script>
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <Footer />
          <WhatsAppFloat />
          <Analytics />
        </MotionProvider>
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
