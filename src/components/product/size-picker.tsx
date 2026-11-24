"use client";

/** Segmented pack-size control used on product cards and the product page. */
export function SizePicker({
  sizes,
  value,
  onChange,
  className = "",
  large = false,
}: {
  sizes: string[];
  value: string;
  onChange: (s: string) => void;
  className?: string;
  large?: boolean;
}) {
  return (
    // Segmented control: one hairline track, the chosen size sits on a dark pill.
    <div
      role="radiogroup"
      aria-label="Pack size"
      className={`inline-flex max-w-full flex-wrap gap-0.5 self-start rounded-full border border-line bg-cream p-0.5 ${className}`}
    >
      {sizes.map((s) => {
        const on = s === value;
        const [qty, unit] = s.split(" ");
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={s}
            onClick={() => onChange(s)}
            className={`rounded-full tabular-nums transition duration-300 ${
              large ? "min-w-[4.5rem] px-5 py-2 text-sm" : "min-w-12 px-3 py-1 text-xs"
            } ${
              on
                ? "bg-brand-ink font-semibold text-white shadow-[0_4px_12px_-4px_rgb(43_42_41/0.6)]"
                : "font-medium text-brand-ink/70 hover:bg-white hover:text-brand-ink"
            }`}
          >
            {qty}
            <span className={`ml-0.5 ${on ? "text-haldi-300" : "text-muted"}`}>{unit}</span>
          </button>
        );
      })}
    </div>
  );
}
