import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductInfo } from "@/components/product/product-info";
import { RecipeCard } from "@/components/resources/cards";
import { getCategory, getProduct, products } from "@/data/products";
import { recipes } from "@/data/resources";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: product.name,
    description: product.description,
    path: `/products/${slug}`,
    image: `products/${slug}`,
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .sort((a, b) => Number(!!b.images) - Number(!!a.images))
    .slice(0, 4);
  const usedIn = recipes.filter((r) => r.uses.includes(product.slug));

  return (
    <>
      <div className="border-b border-line bg-white">
        <nav aria-label="Breadcrumb" className="container-page py-4 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-chilli-600">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/products" className="hover:text-chilli-600">Products</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/products#${category.id}`} className="hover:text-chilli-600">{category.name}</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-brand-ink">{product.name}</li>
          </ol>
        </nav>
      </div>

      <section className="container-page grid items-start gap-10 py-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 lg:py-14">
        <div className="lg:sticky lg:top-32">
          <ProductGallery product={product} />
        </div>

        <ProductInfo product={product} category={category} />
      </section>

      {usedIn.length > 0 && (
        <section className="container-page py-12">
          <h2 className="font-display text-2xl font-bold text-brand-ink">Cook with {product.name}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {usedIn.map((r) => (
              <RecipeCard key={r.slug} recipe={r} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="container-page py-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-brand-ink">More {category.name.toLowerCase()}</h2>
            <Link href={`/products#${category.id}`} className="font-display text-sm font-semibold text-chilli-600">View all</Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
