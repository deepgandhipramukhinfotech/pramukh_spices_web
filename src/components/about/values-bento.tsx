import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icons";
import { Sunburst } from "@/components/ui/sunburst";
import { SCOOP_SIZE } from "@/lib/media";
import { stagger } from "@/lib/reveal";
import { ExportMap } from "./export-map";

type Value = {
  icon: IconName;
  title: string;
  body: string;
  /** Hand-drawn spice from /images/line-art, shown faintly in the corner. */
  sketch: string;
  /** Optional imagery blended into the tile instead of the sketch. */
  art?: ReactNode;
  /** Tile colours and grid placement. */
  className: string;
  iconClass: string;
};

const values: Value[] = [
  {
    icon: "leaf",
    title: "Purity",
    body: "No artificial colours, no preservatives, no fillers. Only the spice, exactly as it grew.",
    sketch: "cardamom",
    // Blended into the tile at rest; a full-colour copy fades in on hover.
    art: (
      <span className="pointer-events-none absolute -right-[18%] -top-[14%] w-[88%]">
        <Image
          src="/images/spices-spread.webp"
          alt=""
          width={1400}
          height={1302}
          sizes="(min-width: 1024px) 320px, 70vw"
          className="w-full opacity-45 mix-blend-multiply transition duration-700 ease-out [mask-image:radial-gradient(closest-side,#000_55%,transparent_100%)] group-hover:-rotate-6 group-hover:scale-105"
        />
        <Image
          src="/images/spices-spread.webp"
          alt=""
          width={1400}
          height={1302}
          sizes="(min-width: 1024px) 320px, 70vw"
          className="absolute inset-0 w-full opacity-0 group-hover:opacity-90 transition duration-700 ease-out [mask-image:radial-gradient(closest-side,#000_55%,transparent_100%)] group-hover:-rotate-6 group-hover:scale-105"
        />
      </span>
    ),
    className: "bg-haldi-400 text-brand-ink lg:col-span-1",
    iconClass: "bg-brand-ink text-haldi-300",
  },
  {
    icon: "snow",
    title: "Freshness",
    body: "Ground cool so the essential oils stay in, then sealed in multi-layer zip pouches that keep the aroma there.",
    sketch: "chilli-long",
    // Same photo as the "A pinch of truth" band on the home page.
    art: (
      <span className="pointer-events-none absolute inset-0">
        <Image
          src="/images/golden-spices.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 400px, 90vw"
          className="object-cover opacity-55 mix-blend-luminosity transition duration-700 ease-out [mask-image:linear-gradient(to_bottom,#000_0%,#000_30%,transparent_82%)] group-hover:scale-105"
        />
        <Image
          src="/images/golden-spices.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 400px, 90vw"
          className="object-cover opacity-0 group-hover:opacity-90 transition duration-700 ease-out [mask-image:linear-gradient(to_bottom,#000_0%,#000_30%,transparent_82%)] group-hover:scale-105"
        />
      </span>
    ),
    className: "bg-[#5f6d22] text-white",
    iconClass: "bg-white/15 text-white",
  },
  {
    icon: "shield",
    title: "100% Hygiene",
    body: "Cleaned, ground and packed in a hygienic facility under strict food safety standards.",
    sketch: "star-anise",
    // Photo: Walter Otto on Unsplash (Unsplash License).
    art: (
      <Image
        src="/images/hygiene.webp"
        alt=""
        width={900}
        height={1359}
        sizes="(min-width: 1024px) 260px, 60vw"
        className="pointer-events-none absolute right-0 top-0 h-[82%] w-[64%] object-cover object-[50%_12%] opacity-70 transition duration-700 ease-out [mask-composite:intersect] [mask-image:linear-gradient(to_left,#000_35%,transparent_100%),linear-gradient(to_top,transparent_0%,#000_45%)] group-hover:opacity-90"
      />
    ),
    className: "border border-line bg-white text-brand-ink",
    iconClass: "bg-chilli-50 text-chilli-600",
  },
  {
    icon: "medal",
    title: "Trusted Quality",
    body: "Every batch is checked for colour, moisture, aroma and taste before it carries our name.",
    sketch: "clove",
    // Three scoops piled in the top-right corner, bowls together and handles
    // fanning out (up, left, right) so no two handles touch. Chilli largest.
    art: (
      <>
        {[
          {
            src: "/images/scoop-red-chilli.webp",
            x: "72%",
            y: "27%",
            w: "50%",
            r: -35,
            z: 2,
          },
          {
            src: "/images/scoop-turmeric.webp",
            x: "55%",
            y: "15%",
            w: "38%",
            r: 5,
            z: 1,
          },
          {
            src: "/images/scoop-coriander.webp",
            x: "90%",
            y: "20%",
            w: "35%",
            r: -70,
            z: 3,
          },
        ].map((sc) => (
          <Image
            key={sc.src}
            src={sc.src}
            alt=""
            {...SCOOP_SIZE}
            sizes="(min-width: 1024px) 200px, 50vw"
            className="pointer-events-none absolute max-w-none opacity-60 drop-shadow-[0_12px_14px_rgb(60_0_0/0.5)] transition-[scale,opacity] duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
            style={{
              left: sc.x,
              top: sc.y,
              width: sc.w,
              zIndex: sc.z,
              translate: "-50% -50%",
              rotate: `${sc.r}deg`,
            }}
          />
        ))}
      </>
    ),
    className: "bg-chilli-600 text-white",
    iconClass: "bg-white/15 text-white",
  },
];

/** Faint line-drawn spice in a tile corner, tinted with the tile's text colour. */
function Sketch({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-6 -right-6 size-40 bg-current opacity-[0.13] transition duration-700 ease-out group-hover:-rotate-12 group-hover:scale-110"
      style={
        {
          maskImage: `url(/images/line-art/${name}.webp)`,
          maskSize: "contain",
          maskRepeat: "no-repeat",
          maskPosition: "center",
        } as CSSProperties
      }
    />
  );
}

/**
 * "What we stand for": a bento grid. A headline tile, four promise tiles in
 * spice colours, and a wide export band. Every promise is written out in
 * full, so nothing hides behind a hover.
 */
export function ValuesBento() {
  return (
    <section className="container-page py-20 sm:py-24">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* headline tile */}
        <li
          data-reveal
          className="group relative isolate overflow-hidden rounded-[2rem] bg-cream p-8 ring-1 ring-line sm:col-span-2 sm:p-10"
        >
          <Sunburst
            color="#f7b928"
            rays={22}
            className="absolute -right-48 -top-48 -z-10 size-[34rem] opacity-25 transition duration-1000 ease-out group-hover:rotate-12 group-hover:opacity-70"
          />
          <p className="eyebrow">What we stand for</p>
          <h2 className="mt-4 max-w-md font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.01em] text-brand-ink sm:text-5xl">
            Quality means <span className="text-chilli-600">everything.</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            It is printed on every pack, and it is how we decide everything
            else. Five promises we keep, batch after batch.
          </p>
        </li>

        {values.map((v, i) => (
          <li
            key={v.title}
            data-reveal
            style={stagger(i + 1)}
            className={`group relative flex min-h-64 flex-col overflow-hidden rounded-[2rem] p-7 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_50px_-30px_rgb(60_20_10/0.5)] ${v.className}`}
          >
            {v.art ?? <Sketch name={v.sketch} />}
            <span
              className={`relative flex size-12 items-center justify-center rounded-2xl ${v.iconClass}`}
            >
              <Icon name={v.icon} className="size-6" />
            </span>
            <h3 className="relative mt-auto pt-10 font-display text-2xl font-bold tracking-tight">
              {v.title}
            </h3>
            <p className="relative mt-2 max-w-[34ch] text-[0.9375rem] leading-relaxed opacity-85">
              {v.body}
            </p>
          </li>
        ))}

        {/* export band */}
        <li
          data-reveal
          style={stagger(5)}
          className="relative isolate overflow-hidden rounded-[2rem] bg-brand-ink p-7 text-white sm:col-span-2 sm:p-10 lg:col-span-3"
        >
          <span
            aria-hidden="true"
            className="absolute -right-32 -top-40 -z-10 size-[30rem] rounded-full bg-[radial-gradient(circle,rgb(200_22_31/0.35),transparent_70%)]"
          />
          <ExportMap />
        </li>
      </ul>
    </section>
  );
}
