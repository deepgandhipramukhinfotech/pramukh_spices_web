import type { Metadata } from "next";
import { company } from "@/data/site";

/**
 * Live address of the site, used for the absolute links in share previews.
 * Set NEXT_PUBLIC_SITE_URL to the live domain. On Vercel the production domain is used when it is not set.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://pramukhspices.com");

/**
 * Title, description and share preview (Facebook, WhatsApp, LinkedIn, X and others) of a page.
 * `image` is a file in public/og without its extension, made by scripts/og-images/render.mjs.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
}: {
  /** Leave out to use the site's default title. */
  title?: string;
  description: string;
  path: string;
  image: string;
  type?: "website" | "article";
}): Metadata {
  const shareTitle = title ? `${title} | ${company.brand}` : `${company.brand} | ${company.tagline}`;
  const images = [
    { url: `/og/${image}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: shareTitle },
  ];
  return {
    ...(title && { title }),
    description,
    openGraph: { siteName: company.brand, locale: "en_IN", type, url: path, title: shareTitle, description, images },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}
