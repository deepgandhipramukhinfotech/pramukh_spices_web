import Image from "next/image";
import type { CSSProperties } from "react";
import { company } from "@/data/site";

/** Hand-drawn spice line art, tinted through a CSS mask. Pure decoration. */
const sketches: { name: string; className: string; drift: string }[] = [
  {
    name: "chilli-long",
    className: "-left-[6%] top-[2%] w-[30%] -rotate-12",
    drift: "-14%",
  },
  {
    name: "star-anise",
    className: "-right-[2%] top-[30%] w-[22%] rotate-12",
    drift: "10%",
  },
  {
    name: "cardamom",
    className: "-left-[10%] top-[52%] w-[24%] rotate-6",
    drift: "-8%",
  },
  {
    name: "cinnamon-sticks",
    className: "right-[4%] -bottom-[2%] w-[34%] -rotate-6",
    drift: "12%",
  },
  {
    name: "clove",
    className: "left-[40%] -top-[6%] w-[14%] rotate-[24deg]",
    drift: "-10%",
  },
];

/**
 * "Pramukh means leader" artwork: an arched window onto spice spoons that all
 * point to one centre, a spread of loose spices breaking out of the frame,
 * the logo on a nameplate, a "since" seal and faint line-drawn spices behind.
 * Layers drift at different speeds on scroll (CSS only, see `.drift`).
 */
export function LeaderVisual() {
  // Fixed year, same as the stats on the home page (no new Date() during prerender).
  const years = 2026 - company.since;
  const seal = `ESTD ${company.since} • VADODARA • INDIA • `;

  return (
    <div
      data-reveal="scale"
      className="relative mx-auto aspect-[4/4.6] w-full max-w-md"
    >
      {/* line-art spices in the background */}
      {sketches.map((s) => (
        <span
          key={s.name}
          aria-hidden="true"
          className={`drift absolute aspect-square bg-haldi-500/45 ${s.className}`}
          style={
            {
              maskImage: `url(/images/line-art/${s.name}.webp)`,
              maskSize: "contain",
              maskRepeat: "no-repeat",
              maskPosition: "center",
              "--drift": s.drift,
            } as CSSProperties
          }
        />
      ))}

      {/* offset gold outline, echoing the arch */}
      <span
        aria-hidden="true"
        className="absolute inset-[5%_2%_6%_14%] rounded-t-full rounded-b-[2.5rem] border-2 border-haldi-400"
      />

      {/* arched window onto the spice spoons */}
      <div className="absolute inset-[0_10%_12%_6%] overflow-hidden rounded-t-full rounded-b-[2.5rem] bg-brand-ink shadow-[0_40px_70px_-35px_rgb(60_20_10/0.7)]">
        <Image
          src="/images/spice-spoons.webp"
          alt="Wooden spoons of Indian spices arranged so they all point to one centre"
          fill
          sizes="(min-width: 1024px) 420px, 80vw"
          className="drift object-cover object-[52%_50%]"
          style={{ "--drift": "-6%", scale: "1.14" } as CSSProperties}
        />
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_42%,transparent_0%,rgb(26_14_6/0.15)_55%,rgb(26_14_6/0.7)_100%)]" />
      </div>

      {/* loose spices spilling out of the frame */}
      <Image
        src="/images/spices-spread.webp"
        alt=""
        width={1400}
        height={1302}
        sizes="(min-width: 1024px) 240px, 45vw"
        className="drift absolute -bottom-[2%] -left-[6%] w-[52%] drop-shadow-[0_24px_24px_rgb(60_20_10/0.35)]"
        style={{ "--drift": "-10%" } as CSSProperties}
      />

      {/* logo, centred at the top of the arch (arch spans 6%..90% of the width) */}
      <div className="absolute left-[48%] top-[7%] w-[40%] -translate-x-1/2">
        <Image
          src="/brand/pramukh-logo.svg"
          alt="Pramukh logo"
          width={2944}
          height={1841}
          unoptimized
          className="w-full drop-shadow-[0_10px_18px_rgb(0_0_0/0.55)]"
        />
        {/* <p className="mt-2 flex items-center justify-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-muted">
          <span lang="hi" className="font-[family-name:var(--font-deva)] text-sm normal-case tracking-normal text-chilli-600">
            प्रमुख
          </span>
          <span aria-hidden="true" className="h-3 w-px bg-line" />
          Leader
        </p> */}
      </div>

      {/* since seal */}
      <div className="absolute bottom-[5%] right-[4%] size-[26%]">
        <div className="absolute inset-0 rounded-full bg-chilli-600 shadow-[0_16px_30px_-12px_rgb(92_10_15/0.6)]" />
        <svg
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="absolute inset-0 size-full motion-safe:animate-[spin_40s_linear_infinite]"
        >
          <defs>
            <path
              id="leader-seal"
              d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0"
            />
          </defs>
          <text
            fill="#fff"
            fontSize="9.2"
            fontWeight="600"
            letterSpacing="1.6"
            fontFamily="var(--font-poppins), sans-serif"
          >
            <textPath href="#leader-seal">{seal}</textPath>
          </text>
        </svg>
        <div className="absolute inset-[26%] flex flex-col items-center justify-center rounded-full bg-haldi-400 text-brand-ink">
          <span className="font-display text-[clamp(0.9rem,2.4vw,1.25rem)] font-extrabold leading-none tabular-nums">
            {years}+
          </span>
          <span className="mt-0.5 text-[0.5rem] font-semibold uppercase tracking-widest">
            years
          </span>
        </div>
      </div>
    </div>
  );
}
