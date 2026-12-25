import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import { CoverArt } from "@/components/resources/cards";
import { getProduct } from "@/data/products";
import { getRecipe, recipes } from "@/data/resources";

export function generateStaticParams() {
  return recipes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/recipes/[slug]">): Promise<Metadata> {
  const recipe = getRecipe((await params).slug);
  if (!recipe) return {};
  return pageMetadata({
    title: recipe.title,
    description: recipe.excerpt,
    path: `/resources/recipes/${recipe.slug}`,
    image: `recipes/${recipe.slug}`,
    type: "article",
  });
}

export default async function RecipePage({ params }: PageProps<"/resources/recipes/[slug]">) {
  const recipe = getRecipe((await params).slug);
  if (!recipe) notFound();
  const used = recipe.uses.map(getProduct).filter((p) => p !== undefined);

  return (
    <article>
      <header className="container-page grid gap-10 py-12 lg:grid-cols-2 lg:items-center">
        <div>
          <Link href="/resources#recipes" className="text-sm font-semibold text-chilli-600">← All recipes</Link>
          <p className="eyebrow mt-6">Recipe</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-5xl">{recipe.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{recipe.excerpt}</p>
          <dl className="mt-8 flex flex-wrap gap-3">
            {[
              ["Time", recipe.time],
              ["Serves", String(recipe.serves)],
              ["Level", recipe.level],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-line bg-white px-5 py-3">
                <dt className="text-xs uppercase tracking-widest text-muted">{k}</dt>
                <dd className="font-display font-semibold text-brand-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <CoverArt tint={recipe.tint} slugs={recipe.uses} photo={recipe.photo} corner={!!recipe.photo} className="h-80 rounded-[2rem] sm:h-96" />
      </header>

      <div className="container-page grid gap-10 py-8 lg:grid-cols-[1fr_1.6fr]">
        <section className="h-fit rounded-[2rem] border border-line bg-white p-7 lg:sticky lg:top-32">
          <h2 className="font-display text-xl font-bold text-brand-ink">Ingredients</h2>
          <ul className="mt-4 space-y-3">
            {recipe.ingredients.map((i) => (
              <li key={i} className="flex gap-3 text-brand-ink/85">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-chilli-600" />
                {i}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-display text-xl font-bold text-brand-ink">Method</h2>
          <ol className="mt-6 space-y-6">
            {recipe.steps.map((s, i) => (
              <li key={i} className="flex gap-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-chilli-600 font-display font-bold tabular-nums text-white">
                  {i + 1}
                </span>
                <p className="pt-1.5 text-lg leading-relaxed text-brand-ink/85">{s}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="container-page py-12">
        <h2 className="font-display text-2xl font-bold text-brand-ink">Spices in this recipe</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {used.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </article>
  );
}
