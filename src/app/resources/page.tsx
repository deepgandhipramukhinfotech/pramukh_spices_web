import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PostCard, RecipeCard } from "@/components/resources/cards";
import { PageHero, SectionHeading } from "@/components/ui/section-heading";
import { posts, recipes } from "@/data/resources";

export const metadata: Metadata = pageMetadata({
  title: "Recipes & Blog",
  description:
    "Indian recipes made with Pramukh spices, and guides to choosing, using and storing spices.",
  path: "/resources",
  image: "resources",
});

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        image="/images/turmeric-mound.webp"
        eyebrow="Resources"
        title="Recipes and stories from the pramukh spice box"
      >
        Everyday Indian recipes made with Pramukh spices, plus simple guides to
        choosing and storing them.
      </PageHero>

      <section id="recipes" className="container-page scroll-mt-32 py-16">
        <SectionHeading eyebrow="Recipes" title="Cook with Pramukh" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recipes.map((r) => (
            <RecipeCard key={r.slug} recipe={r} />
          ))}
        </div>
      </section>

      <section id="blog" className="container-page scroll-mt-32 py-8">
        <SectionHeading eyebrow="Blog" title="Spice guides" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
