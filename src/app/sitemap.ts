import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { posts, recipes } from "@/data/resources";
import { siteUrl } from "@/lib/seo";

/** Every page of the site, for search engines. New products, recipes and articles are added by themselves. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...["products", "about", "resources", "contact"].map((page) => ({ url: `${siteUrl}/${page}` })),
    ...products.map((p) => ({ url: `${siteUrl}/products/${p.slug}` })),
    ...recipes.map((r) => ({ url: `${siteUrl}/resources/recipes/${r.slug}` })),
    ...posts.map((p) => ({ url: `${siteUrl}/resources/blog/${p.slug}`, lastModified: p.date })),
  ];
}
