"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { Category, Product } from "@/data/products";
import { company } from "@/data/site";
import { Icon, type IconName } from "@/components/ui/icons";
import { SCOOP_SIZE } from "@/lib/media";
import { SizePicker } from "./size-picker";

const trust: { icon: IconName; label: string }[] = [
  { icon: "leaf", label: "100% pure" },
  { icon: "shield", label: "No preservatives" },
  { icon: "snow", label: "Cold-ground" },
  { icon: "globe", label: "Export quality" },
];

/** Right-hand column of the product page: title, size picker, enquiry actions and detail accordions. */
export function ProductInfo({ product, category }: { product: Product; category: Category }) {
  const [size, setSize] = useState(product.sizes[0]);
  const ingredients = product.ingredients ?? product.name.replace(/ (Powder|Whole|Seeds?)$/i, "");
  const enquiry = `/contact?product=${product.slug}&size=${encodeURIComponent(size)}`;

  return (
    <div>
      <p className="eyebrow">{category.name}</p>
      <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-brand-ink sm:text-[2rem] sm:leading-tight">
        {product.name}
        {product.hindi && (
          <span className="mt-1 block text-base font-normal text-muted" lang="hi">
            ({product.hindi})
          </span>
        )}
      </h1>

      <ul className="mt-4 flex flex-wrap gap-2">
        {(product.claims ?? category.promise).map((c) => (
          <li key={c} className="rounded-md bg-chilli-50 px-2.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-chilli-700">
            {c}
          </li>
        ))}
      </ul>

      <p className="mt-5 leading-relaxed text-brand-ink/80">{product.description}</p>

      <hr className="my-7 border-line" />

      <p className="font-display text-sm font-semibold text-brand-ink">
        Pack size: <span className="text-chilli-600">{size}</span>
      </p>
      <SizePicker sizes={product.sizes} value={size} onChange={setSize} large className="mt-3" />

      <div className="mt-7 grid gap-3 sm:grid-cols-2">
        <Link href={enquiry} className="btn btn-primary py-3.5">
          Enquire for {size}
        </Link>
        <a href={company.phone.href} className="btn border-2 border-brand-ink text-brand-ink hover:bg-brand-ink hover:text-white">
          <Icon name="phone" className="size-4" /> Call to order
        </a>
      </div>

      <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {trust.map((t) => (
          <li key={t.label} className="flex flex-col items-center gap-2 rounded-2xl bg-blush/70 px-2 py-4 text-center">
            <Icon name={t.icon} className="size-6 text-chilli-600" />
            <span className="text-xs font-semibold text-brand-ink">{t.label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 divide-y divide-line border-y border-line">
        <Accordion title="Description" open>
          <p>{product.description}</p>
          {product.scoop && (
            <div className="mt-4 flex items-center gap-4 rounded-2xl bg-blush/70 p-3">
              <Image src={product.scoop} alt={`Loose ${product.name.toLowerCase()} on a wooden scoop`} {...SCOOP_SIZE} sizes="96px" className="w-20 shrink-0 -rotate-6" />
              <p className="text-sm">
                Inside the pack: 100% {ingredients.toLowerCase()}, cleaned, graded and cold-ground. Nothing added for colour or bulk.
              </p>
            </div>
          )}
        </Accordion>
        <Accordion title="Ingredients">
          <p>{ingredients}</p>
          <p className="mt-2 text-sm text-muted">No added colour, flavour or preservatives.</p>
        </Accordion>
        {product.images && (
          <Accordion title="Nutrition facts">
            <Image src={product.images.nutrition} alt={`Nutrition facts for Pramukh ${product.name}`} width={1600} height={1600} sizes="(min-width: 1024px) 560px, 100vw" className="w-full rounded-xl border border-line" />
          </Accordion>
        )}
        <Accordion title="Best used for">
          <ul className="grid gap-2 sm:grid-cols-2">
            {product.uses.map((u) => (
              <li key={u} className="flex items-center gap-2">
                <span className="size-1.5 shrink-0 rounded-full bg-chilli-600" /> {u}
              </li>
            ))}
          </ul>
        </Accordion>
        <Accordion title="Storage & shelf life">
          <p>Store in a cool, dry place away from sunlight. Close the zip tightly after every use and always use a dry spoon.</p>
          <p className="mt-2 text-sm text-muted">Best before: see the date printed on the pack. Product of India.</p>
        </Accordion>
      </div>
    </div>
  );
}

function Accordion({ title, children, open = false }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details className="group/acc" open={open}>
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-base font-semibold text-brand-ink [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-full bg-blush text-chilli-600 transition group-open/acc:rotate-45">
          +
        </span>
      </summary>
      <div className="pb-5 leading-relaxed text-brand-ink/80">{children}</div>
    </details>
  );
}
