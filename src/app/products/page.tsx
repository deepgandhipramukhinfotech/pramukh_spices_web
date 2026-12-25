import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ProductsBrowser } from "@/components/product/products-browser";
import { PageHero } from "@/components/ui/section-heading";
import { products } from "@/data/products";

export const metadata: Metadata = pageMetadata({
  title: "Products",
  description: "Ground spices, blended masalas and whole spices from Pramukh, in pack sizes from 50 g to 5 kg.",
  path: "/products",
  image: "products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero image="/images/spice-spoons.webp" eyebrow="Our products" title="Spices for every Indian kitchen">
        {products.length} ground spices, masalas and whole spices. Cleaned, graded and packed in Vadodara, Gujarat.
      </PageHero>
      <section className="container-page py-12 sm:py-16">
        <ProductsBrowser />
      </section>
    </>
  );
}
