import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { MotionProvider } from "@/components/MotionProvider";
import { site } from "@/content/site";
import { fontVariables } from "@/lib/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.defaultTitle,
    template: `%s | ${site.name}`,
  },
  description: site.defaultDescription,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#2A1744",
};

/*
 * Runs before the first paint (render-blocking, ~200 bytes): decides whether
 * the homepage intro plays. It only reads sessionStorage in this tab and adds
 * a class to <html>; HomeIntro.tsx records that the intro was seen.
 * Allowed by the CSP's script-src 'unsafe-inline' (see SECURITY.md).
 */
const introScript =
  'try{var d=document.documentElement;if(sessionStorage.getItem("by-intro"))d.classList.add("intro-seen");else if(location.pathname==="/")d.classList.add("intro-play")}catch(e){}';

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
        </MotionProvider>
      </body>
    </html>
  );
}
