import Image from "next/image";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icons";
import { Sunburst } from "@/components/ui/sunburst";
import { company } from "@/data/site";
import { WORLD_DOTS } from "@/data/world-dots";
import { stagger } from "@/lib/reveal";

/** Map position for a longitude/latitude, in the dot map's own units (same as the export map). */
const pt = (lon: number, lat: number) => ({ x: lon + 180, y: 80 - lat });
const VADODARA = pt(73.18, 22.31);
// Australia first: our main export market, so it gets a label and a bigger marker.
const SYDNEY = pt(151.2, -33.87);
const MARKETS = [SYDNEY, pt(-79.38, 43.65), pt(-0.13, 51.5), pt(55.27, 25.2)];

/** Key words in each statement get a soft highlighter stroke. */
function Mark({ children, tone }: { children: ReactNode; tone: "light" | "dark" }) {
  return (
    <span
      className={`bg-[length:100%_0.38em] bg-[position:0_88%] bg-no-repeat px-0.5 ${
        tone === "light"
          ? "bg-[linear-gradient(transparent,transparent),linear-gradient(#ffd56a,#ffd56a)]"
          : "bg-[linear-gradient(transparent,transparent),linear-gradient(rgb(247_185_40/0.45),rgb(247_185_40/0.45))]"
      }`}
    >
      {children}
    </span>
  );
}

type Pillar = { icon: IconName; title: string; body: string };

const missionPillars: Pillar[] = [
  { icon: "leaf", title: "Authentic", body: "True Indian taste, no shortcuts" },
  { icon: "snow", title: "Fresh", body: "Cold-ground and sealed the same day" },
  { icon: "store", title: "Customer first", body: "Homes, stores and importers alike" },
];

const visionPillars: Pillar[] = [
  { icon: "taste", title: "Innovation", body: "Better processing, better packs" },
  { icon: "medal", title: "Quality", body: "Certified at every step" },
  { icon: "shield", title: "Trust", body: "Partners for the long run" },
];

/**
 * Mission and vision as two connected panels: what we do today (warm, from
 * the spice itself) and where we are going (dark, the world map with routes
 * leaving Vadodara). The statements are the company's own wording.
 */
export function MissionVision() {
  return (
    <section className="bg-blush py-20 sm:py-24">
      <div className="container-page">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Why we exist</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-4xl">
            Today&rsquo;s promise. Tomorrow&rsquo;s ambition.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Everything we grind, pack and ship starts from these two lines.
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 lg:grid-cols-2">
          {/* Mission: today */}
          <article data-reveal="left" className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-line bg-white">
            <div className="relative h-44 overflow-hidden sm:h-52">
              <span aria-hidden="true" className="absolute right-6 top-3 z-10 font-serif text-6xl leading-none text-white/30 sm:right-8">01</span>
              <Image
                src="/images/turmeric-mound.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover object-[70%_60%] transition duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(30_12_2/0.15)_0%,rgb(30_12_2/0.55)_100%)]" />
              <div className="absolute inset-x-6 bottom-5 flex items-end justify-between sm:inset-x-8">
                <div>
                  <p className="eyebrow-light">Today</p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-white sm:text-4xl">Our mission</p>
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="font-serif text-xl leading-snug text-brand-ink sm:text-2xl">
                To deliver <Mark tone="light">authentic Indian food products</Mark> with superior{" "}
                <Mark tone="light">quality</Mark>, <Mark tone="light">freshness</Mark> and{" "}
                <Mark tone="light">customer satisfaction</Mark>.
              </p>
              <ul className="mt-auto grid gap-3 pt-8 sm:grid-cols-3">
                {missionPillars.map((p, i) => (
                  <li key={p.title} data-reveal style={stagger(i)} className="flex items-center gap-3 rounded-2xl bg-blush/70 p-4 sm:block">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-chilli-600 text-white">
                      <Icon name={p.icon} className="size-[1.125rem]" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-brand-ink sm:mt-3">{p.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Vision: tomorrow */}
          <article
            data-reveal="right"
            className="relative flex flex-col overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_120%_at_80%_0%,#8f1218_0%,#4d080c_55%,#2a0507_100%)] text-white"
          >
            <Sunburst color="#f7b928" rays={22} className="pointer-events-none absolute -right-40 -top-48 size-[34rem] opacity-[0.08]" />
            {/* whole map always fits, so Australia (bottom right) is never cropped */}
            <div className="relative aspect-[20/7] sm:aspect-auto sm:h-52">
              <span aria-hidden="true" className="absolute right-6 top-3 z-10 font-serif text-6xl leading-none text-white/15 sm:right-8">02</span>
              <svg viewBox="0 16 360 126" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
                <path d={WORLD_DOTS} stroke="white" strokeOpacity="0.22" strokeWidth="1.15" strokeLinecap="round" fill="none" />
                {MARKETS.map((m, i) => {
                  const mx = (VADODARA.x + m.x) / 2;
                  const my = (VADODARA.y + m.y) / 2 - Math.min(30, Math.hypot(m.x - VADODARA.x, m.y - VADODARA.y) * 0.3);
                  return (
                    <g key={i}>
                      <path
                        d={`M${VADODARA.x} ${VADODARA.y} Q${mx} ${my} ${m.x} ${m.y}`}
                        stroke="#ffd56a"
                        strokeOpacity="0.7"
                        strokeWidth="0.6"
                        strokeDasharray="2 2"
                        fill="none"
                        className="motion-safe:animate-[pk-flow_1.2s_linear_infinite]"
                      />
                      <circle cx={m.x} cy={m.y} r={m === SYDNEY ? 2.4 : 1.6} fill="#ffd56a" />
                    </g>
                  );
                })}
                <circle cx={SYDNEY.x} cy={SYDNEY.y} r="3.4" fill="none" stroke="#ffd56a" strokeWidth="0.6" className="export-ping" />
                <text x={SYDNEY.x - 5.5} y={SYDNEY.y + 2.6} textAnchor="end" fontSize="8.5" fontWeight="700" fill="#ffd56a" className="font-display">
                  Australia
                </text>
                <circle cx={VADODARA.x} cy={VADODARA.y} r="3.2" fill="none" stroke="#f22d3a" strokeWidth="0.8" className="export-ping" />
                <circle cx={VADODARA.x} cy={VADODARA.y} r="2.4" fill="#f22d3a" stroke="white" strokeWidth="0.6" />
              </svg>
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(42_5_7/0.8)_0%,rgb(42_5_7/0.35)_45%,transparent_70%)]" />
              <div className="absolute inset-x-6 bottom-5 flex items-end justify-between sm:inset-x-8">
                <div>
                  <p className="eyebrow-light">Tomorrow</p>
                  <p className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">Our vision</p>
                </div>
              </div>
            </div>
            <div className="relative flex flex-1 flex-col p-6 sm:p-8">
              <p className="font-serif text-xl leading-snug sm:text-2xl">
                To become a <Mark tone="dark">globally recognised leader</Mark> in food manufacturing and exports through{" "}
                <Mark tone="dark">innovation</Mark>, <Mark tone="dark">quality</Mark> and <Mark tone="dark">trust</Mark>.
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm text-white/70">
                <Icon name="globe" className="size-4 text-haldi-300" />
                From Vadodara to {company.exportMarkets.slice(0, -1).join(", ")} and {company.exportMarkets.at(-1)} today, and counting.
              </p>
              <ul className="mt-auto grid gap-3 pt-8 sm:grid-cols-3">
                {visionPillars.map((p, i) => (
                  <li key={p.title} data-reveal style={stagger(i)} className="flex items-center gap-3 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10 sm:block">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-haldi-400 text-brand-ink">
                      <Icon name={p.icon} className="size-[1.125rem]" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold sm:mt-3">{p.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-white/65">{p.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* the bridge between today and tomorrow */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 z-10 hidden size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-haldi-400 text-brand-ink shadow-[0_10px_24px_-8px_rgb(92_10_15/0.6)] ring-8 ring-blush lg:flex"
          >
            <Icon name="arrow" className="size-6" />
          </span>
        </div>
      </div>
    </section>
  );
}
