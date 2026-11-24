import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari, Oswald, Poppins } from "next/font/google";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { RevealObserver } from "@/components/motion/reveal-observer";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
// Condensed face for the drawn pack titles, close to the real pouch lettering.
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin"], weight: ["600", "700"] });
// Hindi names on the placeholder packs.
const deva = Noto_Sans_Devanagari({ variable: "--font-deva", subsets: ["devanagari"], weight: ["700"] });
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Pramukh Spices | Quality Means Everything",
    template: "%s | Pramukh Spices",
  },
  description:
    "Pramukh Spices by Pramukh Food Exports Pvt. Ltd., Vadodara. Ground spices, blended masalas and whole spices, made in India and exported worldwide since 2011.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${oswald.variable} ${deva.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <div aria-hidden="true" className="scroll-progress fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-haldi-400 supports-[animation-timeline:scroll()]:block" />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <RevealObserver />
      </body>
    </html>
  );
}
