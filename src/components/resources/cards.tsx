import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/data/products";
import type { Post, Recipe } from "@/data/resources";
import { Sunburst } from "@/components/ui/sunburst";
import { PACK_SIZE } from "@/lib/media";
import type { ReactNode } from "react";

/** Cover art: the products used, on a sunburst in the dish's colour. */
export function CoverArt({
  tint,
  slugs,
  photo,
  corner = false,
  className = "",
}: {
  tint: string;
  slugs: string[];
  photo?: string;
  /** Packs small in the bottom-right corner, so a dish photo stays visible. */
  corner?: boolean;
  className?: string;
}) {
  const packs = slugs.map(getProduct).filter((p) => p?.images).slice(0, 3);
  return (
    <div
      className={`relative flex items-end justify-center overflow-hidden ${className}`}
      style={{ background: `radial-gradient(circle at 50% 110%, color-mix(in oklab, ${tint} 75%, white), color-mix(in oklab, ${tint} 25%, white) 75%)` }}
    >
      {photo ? (
        <>
          <Image src={photo} alt="" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
        </>
      ) : (
        <Sunburst color="#fff" rays={18} className="absolute inset-0 size-full opacity-35" />
      )}
      <div className={corner ? "absolute bottom-[5%] right-[4%] flex h-[52%] items-end" : "relative mb-[5%] flex h-[78%] items-end"}>
        {packs.map((p, i) => (
          <Image
            key={p!.slug}
            src={p!.images!.front}
            alt=""
            {...PACK_SIZE}
            sizes="160px"
            className={`${corner ? "-mx-3" : "-mx-4"} aspect-[995/1400] w-auto max-w-none shrink-0 object-contain drop-shadow-[0_14px_16px_rgb(0_0_0/0.3)] ${
              packs.length > 1 && i === 1 ? "z-10 h-full" : "h-[86%]"
            } ${i === 0 && packs.length > 1 ? "-rotate-6" : ""} ${i === 2 ? "rotate-6" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}

/** Shared card layout for recipes and articles. */
function ResourceCard({
  href,
  kind,
  title,
  excerpt,
  meta,
  cover,
}: {
  href: string;
  kind: string;
  title: string;
  excerpt: string;
  meta: ReactNode;
  cover: ReactNode;
}) {
  return (
    <Link href={href} data-reveal className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgb(92_10_15/0.35)]">
      {cover}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium uppercase tracking-widest text-chilli-600">{kind}</p>
        <h3 className="mt-2 font-display text-xl font-semibold text-brand-ink group-hover:text-chilli-600">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{excerpt}</p>
        <p className="mt-auto pt-5 text-xs font-medium uppercase tracking-wider text-muted">{meta}</p>
      </div>
    </Link>
  );
}

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <ResourceCard
      href={`/resources/recipes/${recipe.slug}`}
      kind="Recipe"
      title={recipe.title}
      excerpt={recipe.excerpt}
      meta={`${recipe.time} · Serves ${recipe.serves} · ${recipe.level}`}
      cover={<CoverArt tint={recipe.tint} slugs={recipe.uses} photo={recipe.photo} corner={!!recipe.photo} className="h-56" />}
    />
  );
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

export function PostCard({ post }: { post: Post }) {
  return (
    <ResourceCard
      href={`/resources/blog/${post.slug}`}
      kind="Article"
      title={post.title}
      excerpt={post.excerpt}
      meta={`${formatDate(post.date)} · ${post.readTime}`}
      cover={<CoverArt tint={post.tint} slugs={post.covers ?? [post.cover]} photo={post.photo} className="h-56" />}
    />
  );
}
