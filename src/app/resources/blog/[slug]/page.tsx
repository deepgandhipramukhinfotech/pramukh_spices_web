import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CoverArt, PostCard, formatDate } from "@/components/resources/cards";
import { getPost, posts } from "@/data/resources";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/resources/blog/${post.slug}`,
    image: `blog/${post.slug}`,
    type: "article",
  });
}

export default async function PostPage({ params }: PageProps<"/resources/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <article className="container-page max-w-4xl py-12">
        <Link href="/resources#blog" className="text-sm font-semibold text-chilli-600">← All articles</Link>
        <p className="eyebrow mt-6">
          {formatDate(post.date)} · {post.readTime}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-[-0.01em] text-brand-ink sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-xl leading-relaxed text-muted">{post.excerpt}</p>
        <CoverArt tint={post.tint} slugs={post.covers ?? [post.cover]} photo={post.photo} className="mt-10 h-72 rounded-[2rem] sm:h-96" />
        <div className="mx-auto mt-12 max-w-[65ch] space-y-10">
          {post.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-2xl font-bold text-brand-ink">{s.heading}</h2>
              {s.body.map((p, i) => (
                <p key={i} className="mt-4 text-lg leading-relaxed text-brand-ink/85">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>

      <section className="container-page py-12">
        <h2 className="font-display text-2xl font-bold text-brand-ink">Keep reading</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {more.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
