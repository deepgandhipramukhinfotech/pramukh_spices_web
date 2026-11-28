import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icons";
import { stagger } from "@/lib/reveal";

/* White line icons for each stage (24 x 24). */
const icons: Record<string, ReactNode> = {
  source: (
    <>
      <path d="M4 12 10 7l6 5" />
      <path d="M5.5 11v4.5h9V11" />
      <path d="M8.5 15.5V13h3v2.5" />
      <path d="M2 18.5c6-2.5 12-2.5 20 0" />
      <path d="M5 21.5c4.5-1.5 9.5-1.5 15 0" />
      <circle cx="19" cy="5" r="2" />
    </>
  ),
  clean: (
    <>
      <path d="M3 7.5c0 1.7 4 3 9 3s9-1.3 9-3-4-3-9-3-9 1.3-9 3Z" />
      <path d="M3 7.5V10c0 1.7 4 3 9 3s9-1.3 9-3V7.5" />
      <path d="M8 5.7v4.6M12 4.7v5.6M16 5.7v4.6" />
      <path
        d="M9 17v.01M12 19.5v.01M15 17v.01M12 15.5v.01M7.5 20.5v.01M16.5 20.5v.01"
        strokeWidth="2.4"
      />
    </>
  ),
  dry: (
    <>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M12 2v1.4M12 12.6V14M6 8h1.4M16.6 8H18M7.8 3.8l1 1M15.2 11.2l1 1M7.8 12.2l1-1M15.2 4.8l1-1" />
      <path d="M3 17h18M5 17l1.2 3h11.6L19 17" />
      <path
        d="M8 15.5v.01M11 15.1v.01M14 15.5v.01M16.5 15.2v.01"
        strokeWidth="2.4"
      />
    </>
  ),
  grind: (
    <>
      {[0, 60, 120].map((r) => (
        <path
          key={r}
          d="M12 2v20M9 4.5l3 2 3-2M9 19.5l3-2 3 2"
          transform={`rotate(${r} 12 12)`}
        />
      ))}
    </>
  ),
  test: (
    <>
      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h5" />
      <path d="M8 7h6M8 10.5h4" />
      <path d="M15 10v3.5l-3 5.5a1 1 0 0 0 .9 1.5h7.2a1 1 0 0 0 .9-1.5l-3-5.5V10M14 10h4M13.4 17h7.2" />
    </>
  ),
  seal: (
    <>
      <path d="M7 3h10l.6 16.2a1.8 1.8 0 0 1-1.8 1.8H8.2a1.8 1.8 0 0 1-1.8-1.8Z" />
      <path d="M7 6.5h10" />
      <path d="m9.5 13.5 2 2 3.5-3.5" />
    </>
  ),
};

const steps = [
  {
    icon: "source",
    title: "Sourced at origin",
    body: "Every spice comes straight from the region best known for growing it, at its finest.",
  },
  {
    icon: "clean",
    title: "Clean & graded",
    body: "Machine-cleaned, sieved and hand-sorted to remove stones, dust and stems.",
  },
  {
    icon: "dry",
    title: "Sun dried",
    body: "Whole spices dried under the open sun, in a clean, hygienically maintained drying area.",
  },
  {
    icon: "grind",
    title: "Cold ground",
    body: "Temperature-controlled milling keeps essential oils and colour intact.",
  },
  {
    icon: "test",
    title: "Batch tested",
    body: "Each batch is checked for colour, moisture, aroma and taste.",
  },
  {
    icon: "seal",
    title: "Sealed fresh",
    body: "Packed in multi-layer zip pouches in a hygienic facility.",
  },
];

/* Dashed trail through the badge centres, alternately dipping and arching. */
const centre = (i: number) => ((i + 0.5) / steps.length) * 1000;
const TRAIL =
  `M${centre(0)} 50` +
  steps
    .slice(1)
    .map(
      (_, i) =>
        ` Q ${(centre(i) + centre(i + 1)) / 2} ${i % 2 ? 0 : 100} ${centre(i + 1)} 50`,
    )
    .join("");
/** Arrowheads at the middle of each link (where the curve is level). */
const ARROWS = steps.slice(1).map((_, i) => ({
  x: `${((centre(i) + centre(i + 1)) / 2 / 10).toFixed(3)}%`,
  y: i % 2 ? "25%" : "75%",
}));

/** Card fill, shared by the roof and the body so they read as one shape. */
const CARD = "#fdf1d8";

/**
 * "From farm to pack": six house-shaped cards with a brand-red icon badge,
 * linked by a dashed trail on wide screens. The trail draws in as the
 * section scrolls into view (CSS scroll-driven animation, see globals.css).
 */
export function ProcessSteps() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24">
      {/* soft background shapes, faded out at the top and bottom edges so
          they never end in a hard line where the section is clipped */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_22%,black_78%,transparent)]"
      >
        <span className="absolute -left-40 -top-32 size-[22rem] rounded-full bg-blush sm:size-[34rem]" />
        <span className="absolute -bottom-48 right-[-10rem] size-[24rem] rounded-full bg-[#fdf3e1] sm:size-[40rem]" />
      </div>

      <div className="container-page">
        <div
          data-reveal
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="eyebrow">From farm to pack</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-4xl">
              From whole spice to sealed pack. Here&rsquo;s what happens.
            </h2>
          </div>
          <Link
            href="/about"
            className="btn shrink-0 self-start bg-haldi-400 text-brand-ink hover:bg-haldi-300 md:self-auto"
          >
            How we work <Icon name="arrow" className="size-4" />
          </Link>
        </div>

        <ol className="relative mt-16 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-x-4">
          {/* dashed trail linking the badges (one row, wide screens only) */}
          <div
            aria-hidden="true"
            className="process-trail pointer-events-none absolute inset-x-0 top-2 hidden h-20 xl:block"
          >
            <svg
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              className="size-full overflow-visible"
            >
              <path
                d={TRAIL}
                fill="none"
                stroke="#b9a596"
                strokeWidth="2"
                strokeDasharray="7 7"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {ARROWS.map((a) => (
              <svg
                key={a.x}
                viewBox="0 0 12 12"
                className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 text-chilli-600"
                style={{ left: a.x, top: a.y }}
              >
                <path
                  d="M2 1.5 11 6l-9 4.5c1.2-3 1.2-6 0-9Z"
                  fill="currentColor"
                  strokeLinejoin="round"
                  stroke="currentColor"
                />
              </svg>
            ))}
          </div>

          {steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={stagger(i)}
              className="group relative flex flex-col pt-[4.75rem]"
            >
              {/* roof */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 40"
                preserveAspectRatio="none"
                className="absolute inset-x-0 top-[1.25rem] h-14 w-full"
              >
                <path
                  d="M2 40 L50 3 L98 40 Z"
                  fill={CARD}
                  stroke={CARD}
                  strokeWidth="14"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {/* body */}
              <div
                className="relative flex-1 rounded-b-3xl px-5 pb-8 pt-11 text-center xl:px-4"
                style={{ background: CARD }}
              >
                <h3 className="font-display text-lg font-bold tracking-tight text-brand-ink">
                  {s.title}
                </h3>
                <p className="mx-auto mt-3 max-w-[26ch] text-sm leading-relaxed text-brand-ink/75">
                  {s.body}
                </p>
              </div>

              {/* badge: solid on top, melting into the card below */}
              <div className="absolute left-1/2 top-0 size-24 -translate-x-1/2 transition duration-500 group-hover:-translate-y-1">
                <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_70%,#ef4b4f_0%,#c8161f_55%,#a3121a_100%)] [mask-image:linear-gradient(to_bottom,#000_62%,transparent_98%)]" />
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="absolute left-1/2 top-[50%] size-10 -translate-x-1/2 -translate-y-1/2 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icons[s.icon]}
                </svg>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
