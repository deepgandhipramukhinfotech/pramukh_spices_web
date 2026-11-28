import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Fraunces, Inter, Noto_Sans_Devanagari, Oswald, Poppins } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { FloatingContact } from "@/components/site/floating-contact";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
// Condensed face for the drawn pack titles, close to the real pouch lettering.
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin"], weight: ["600", "700"] });
// Hindi names on the placeholder packs.
const deva = Noto_Sans_Devanagari({ variable: "--font-deva", subsets: ["devanagari"], weight: ["700"] });
// Editorial serif for big headlines (font-serif). Body and UI stay on Inter/Poppins.
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: ["500", "600", "700"] });
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  // Used to build absolute links for share previews. Set NEXT_PUBLIC_SITE_URL to the live domain.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://pramukhfood.com"),
  openGraph: { siteName: "Pramukh Spices", type: "website", locale: "en_IN" },
  title: {
    default: "Pramukh Spices | Quality Means Everything",
    template: "%s | Pramukh Spices",
  },
  description:
    "Pramukh Spices by Pramukh Food Exports Pvt. Ltd., Vadodara. Ground spices, blended masalas and whole spices, made in India and exported worldwide since 2011.",
};

/**
 * A page fade is skipped by the browser when the tab is hidden mid-navigation.
 * Navigation still completes; only the animation is dropped. React 19.3 ignores
 * this case, but matches the old browser wording only, so newer Chrome
 * ("...invalid state. Document hidden") shows up as an uncaught error.
 * This swallows exactly that harmless error and nothing else.
 */
const VIEW_TRANSITION_GUARD = `(function(){
  function skipped(e){return !!e&&e.name==="InvalidStateError"&&/Transition was aborted because of invalid state|visibility state/i.test(String(e.message))}
  addEventListener("error",function(ev){if(skipped(ev.error)){ev.preventDefault();ev.stopImmediatePropagation()}},true);
  addEventListener("unhandledrejection",function(ev){if(skipped(ev.reason)){ev.preventDefault();ev.stopImmediatePropagation()}},true);
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${oswald.variable} ${deva.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {/* Runs before the app loads, so it sees the error before any other handler. */}
        <script dangerouslySetInnerHTML={{ __html: VIEW_TRANSITION_GUARD }} />
        <div aria-hidden="true" className="scroll-progress fixed inset-x-0 top-0 z-50 [view-transition-name:scroll-progress] h-[3px] origin-left scale-x-0 bg-haldi-400 supports-[animation-timeline:scroll()]:block" />
        <SiteHeader />
        <main className="flex-1">
          {/* Quick fade between pages. Timing lives in globals.css (.page-fade). */}
          <ViewTransition default="page-fade">{children}</ViewTransition>
        </main>
        <SiteFooter />
        <FloatingContact />
        <RevealObserver />
      </body>
    </html>
  );
}
