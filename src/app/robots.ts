import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** Lets search engines read the whole site and points them to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
