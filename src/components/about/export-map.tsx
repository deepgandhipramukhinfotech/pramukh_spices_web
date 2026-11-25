import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/icons";
import { company } from "@/data/site";
import { WORLD_DOTS, WORLD_VIEWBOX } from "@/data/world-dots";

/** Map position for a longitude/latitude, in the dot map's own units. */
const pt = (lon: number, lat: number) => ({ x: lon + 180, y: 80 - lat });

const ORIGIN = { name: "Vadodara, India", ...pt(73.18, 22.31) };

/** Where each export market sits on the map, with its label offset. */
const MARKETS: Record<string, { lon: number; lat: number; dx: number; dy: number; anchor: "start" | "end" | "middle" }> = {
  Canada: { lon: -79.38, lat: 43.65, dx: 0, dy: -7, anchor: "middle" },
  "United Kingdom": { lon: -0.13, lat: 51.5, dx: 0, dy: -7, anchor: "middle" },
  UAE: { lon: 55.27, lat: 25.2, dx: -6, dy: 2, anchor: "end" },
  Australia: { lon: 151.2, lat: -33.87, dx: 0, dy: 10, anchor: "middle" },
};

/** A gentle arc from the origin to a market, bowed upward (away from the equator). */
function arc(to: { x: number; y: number }) {
  const mx = (ORIGIN.x + to.x) / 2;
  const my = (ORIGIN.y + to.y) / 2;
  const len = Math.hypot(to.x - ORIGIN.x, to.y - ORIGIN.y);
  const lift = Math.min(38, len * 0.32);
  return `M${ORIGIN.x.toFixed(1)} ${ORIGIN.y.toFixed(1)} Q${mx.toFixed(1)} ${(my - lift).toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
}

/**
 * Global Export band: a dot-matrix world map with routes running from
 * Vadodara to every export market. Dashes flow along each route and a small
 * light travels it; destinations pulse. Motion stops for reduced-motion users.
 */
export function ExportMap() {
  const routes = company.exportMarkets
    .filter((m) => MARKETS[m])
    .map((m, i) => {
      const c = MARKETS[m];
      const to = pt(c.lon, c.lat);
      return { name: m, to, c, d: arc(to), delay: `${i * 0.9}s` };
    });

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] lg:items-center">
      <div className="relative">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-haldi-400 text-brand-ink">
          <Icon name="globe" className="size-6" />
        </span>
        <h3 className="mt-8 font-display text-2xl font-bold tracking-tight sm:text-3xl">Global Export</h3>
        <p className="mt-3 max-w-[40ch] text-[0.9375rem] leading-relaxed text-white/75">
          Made to international food safety and export standards, and shipped from Vadodara to importers abroad.
        </p>
        <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
          {[
            { k: String(company.exportMarkets.length), v: "Export markets" },
            { k: String(company.certifications.length), v: "Certifications" },
            { k: "FCL", v: "Container-load supply" },
          ].map((s) => (
            <div key={s.v} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-[0.6875rem] font-semibold uppercase leading-snug tracking-wider text-white/50">{s.v}</dt>
              <dd className="font-display text-2xl font-extrabold text-haldi-400">{s.k}</dd>
            </div>
          ))}
        </dl>
      </div>

      <figure className="relative -mx-2 sm:mx-0">
        <svg viewBox={WORLD_VIEWBOX} className="h-auto w-full overflow-visible" role="img" aria-labelledby="export-map-title">
          <title id="export-map-title">
            {`Map of Pramukh export routes from ${ORIGIN.name} to ${company.exportMarkets.join(", ")}`}
          </title>
          <defs>
            <radialGradient id="export-glow">
              <stop offset="0" stopColor="#f7b928" stopOpacity="0.55" />
              <stop offset="1" stopColor="#f7b928" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* land */}
          <path d={WORLD_DOTS} stroke="rgb(255 255 255 / 0.16)" strokeWidth="1.15" strokeLinecap="round" fill="none" />

          {/* warm glow over India */}
          <circle cx={ORIGIN.x} cy={ORIGIN.y} r="26" fill="url(#export-glow)" />

          {/* routes */}
          {routes.map((r) => (
            <g key={r.name}>
              <path d={r.d} fill="none" stroke="rgb(247 185 40 / 0.22)" strokeWidth="0.7" />
              <path
                d={r.d}
                fill="none"
                stroke="#f7b928"
                strokeWidth="0.8"
                strokeLinecap="round"
                strokeDasharray="1.5 3.5"
                className="export-flow"
              />
              <circle r="1.3" fill="#fff" className="export-travel" style={{ offsetPath: `path("${r.d}")`, animationDelay: r.delay } as CSSProperties} />
            </g>
          ))}

          {/* destinations */}
          {routes.map((r) => (
            <g key={`${r.name}-pin`} transform={`translate(${r.to.x.toFixed(1)} ${r.to.y.toFixed(1)})`}>
              <circle r="2.2" fill="none" stroke="#fff" strokeWidth="0.5" className="export-ping" style={{ animationDelay: r.delay }} />
              <circle r="1.6" fill="#fff" />
              <text
                x={r.c.dx}
                y={r.c.dy}
                textAnchor={r.c.anchor}
                fill="#fff"
                className="export-label"
                fontWeight="600"
                fontFamily="var(--font-poppins), sans-serif"
                paintOrder="stroke"
                stroke="#2b2a29"
                strokeWidth="1.6"
              >
                {r.name}
              </text>
            </g>
          ))}

          {/* origin */}
          <g transform={`translate(${ORIGIN.x.toFixed(1)} ${ORIGIN.y.toFixed(1)})`}>
            <circle r="4" fill="none" stroke="#f7b928" strokeWidth="0.6" className="export-ping" />
            <circle r="2.6" fill="#f7b928" stroke="#2b2a29" strokeWidth="0.8" />
            <text
              x="0"
              y="10"
              textAnchor="middle"
              fill="#ffd56a"
              className="export-label"
              fontWeight="700"
              fontFamily="var(--font-poppins), sans-serif"
              paintOrder="stroke"
              stroke="#2b2a29"
              strokeWidth="1.6"
            >
              {ORIGIN.name}
            </text>
          </g>
        </svg>
      </figure>
    </div>
  );
}
