"use client";

import { useEffect, useMemo, useState } from "react";
import { categories, products, type CategoryId } from "@/data/products";
import { ProductCard } from "./product-card";

type Filter = "all" | CategoryId;
const isFilter = (v: string): v is Filter => v === "all" || categories.some((c) => c.id === v);

/** Category tabs + search. The active category lives in the URL hash (#whole-spices) so it can be linked. */
export function ProductsBrowser() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const read = () => {
      const h = window.location.hash.slice(1);
      setFilter(isFilter(h) ? h : "all");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  const choose = (f: Filter) => {
    setFilter(f);
    history.replaceState(null, "", f === "all" ? window.location.pathname : `#${f}`);
  };

  const q = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      products.filter(
        (p) => (filter === "all" || p.category === filter) && (!q || p.name.toLowerCase().includes(q)),
      ),
    [filter, q],
  );

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All products", count: products.length },
    ...categories.map((c) => ({ id: c.id, label: c.name, count: products.filter((p) => p.category === c.id).length })),
  ];
  const activeCategory = categories.find((c) => c.id === filter);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Product categories" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={filter === t.id}
              onClick={() => choose(t.id)}
              className={`shrink-0 rounded-full border px-5 py-2.5 font-display text-sm font-semibold transition ${
                filter === t.id
                  ? "border-chilli-600 bg-chilli-600 text-white"
                  : "border-line bg-white text-brand-ink hover:border-chilli-200"
              }`}
            >
              {t.label} <span className="ml-1 tabular-nums opacity-70">{t.count}</span>
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <span className="sr-only">Search products</span>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, e.g. jeera, hing…"
            className="w-full rounded-full border border-line bg-white px-5 py-2.5 text-sm outline-none placeholder:text-muted/70 focus:border-chilli-600"
          />
        </label>
      </div>

      {activeCategory && (
        <div className="mt-8 flex flex-col gap-2 rounded-3xl bg-blush p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-brand-ink/80">{activeCategory.description}</p>
          <ul className="flex flex-wrap gap-2">
            {activeCategory.promise.map((p) => (
              <li key={p} className="rounded-full bg-white px-3 py-1 font-display text-xs font-semibold text-chilli-700">
                {p}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-8 text-sm text-muted" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "product" : "products"}
      </p>
      {visible.length ? (
        <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
          {visible.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-3xl border border-dashed border-line p-10 text-center text-muted">
          No products match “{query}”. Try another name, or{" "}
          <button type="button" className="font-semibold text-chilli-600 underline" onClick={() => setQuery("")}>
            clear the search
          </button>
          .
        </p>
      )}
    </div>
  );
}
