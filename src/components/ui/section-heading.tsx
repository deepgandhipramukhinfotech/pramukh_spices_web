import Image from "next/image";
import type { ReactNode } from "react";
import { revealDelay } from "@/lib/reveal";
import { Sunburst } from "./sunburst";

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "left",
  tone = "light",
  action,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  align?: "left" | "center";
  /** `dark` for headings on the brown/red sections. */
  tone?: "light" | "dark";
  action?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div
      data-reveal
      className={`flex flex-col gap-4 ${
        align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className="max-w-2xl">
        {eyebrow && <p className={dark ? "eyebrow-light" : "eyebrow"}>{eyebrow}</p>}
        <h2 className={`mt-3 font-serif text-3xl font-semibold tracking-[-0.01em] sm:text-4xl ${dark ? "text-white" : "text-brand-ink"}`}>{title}</h2>
        {children && <div className={`mt-4 text-base leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>{children}</div>}
      </div>
      {action}
    </div>
  );
}

/** Simple coloured banner at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  children,
  image,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  /** Optional background photo, tinted with the brand red. */
  image?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(120%_140%_at_85%_0%,#f22d3a_0%,#c8161f_40%,#6e0b10_100%)] text-white">
      {image && (
        <>
          <Image src={image} alt="" fill preload sizes="100vw" className="parallax -z-20 scale-125 object-cover" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(110_11_16/0.95)_0%,rgb(160_18_26/0.82)_45%,rgb(110_11_16/0.35)_100%)]" />
        </>
      )}
      <Sunburst color="#fff" rays={20} className="absolute -right-40 -top-56 -z-10 size-[45rem] opacity-[0.14]" />
      <div className="container-page py-16 sm:py-24">
        <p data-reveal className="eyebrow-light">{eyebrow}</p>
        <h1 data-reveal style={revealDelay(120)} className="mt-3 max-w-3xl font-serif text-4xl font-semibold tracking-[-0.01em] sm:text-5xl">{title}</h1>
        {children && <div data-reveal style={revealDelay(240)} className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{children}</div>}
      </div>
    </section>
  );
}
