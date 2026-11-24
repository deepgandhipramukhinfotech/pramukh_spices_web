import Image from "next/image";
import { company } from "@/data/site";
import { stagger } from "@/lib/reveal";

/**
 * Certificate and membership logos with their names.
 * `compact`: small tiles for the home page; `cards`: logo beside text for About Us.
 */
export function Certifications({ variant }: { variant: "compact" | "cards" }) {
  const compact = variant === "compact";
  return (
    <ul className={compact ? "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3" : "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"}>
      {company.certifications.map((c, i) => (
        <li
          key={c.name}
          {...(compact ? {} : { "data-reveal": true, style: stagger(i) })}
          className={compact ? "rounded-2xl border border-line bg-cream p-4" : "flex items-start gap-4 rounded-3xl border border-line bg-white p-6"}
        >
          <Image
            src={c.logo}
            alt={`${c.name} logo`}
            width={251}
            height={201}
            sizes={compact ? "64px" : "72px"}
            className={compact ? "mb-3 h-12 w-auto object-contain" : "h-14 w-[4.375rem] shrink-0 object-contain"}
          />
          <div className="min-w-0">
            <p className={`font-display font-bold text-brand-ink ${compact ? "text-sm" : ""}`}>{c.name}</p>
            <p className={`mt-1 text-muted ${compact ? "text-xs leading-snug" : "text-sm"}`}>{c.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
