import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** While this is a design sample, every page also carries "noindex" (see layout.tsx). */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: process.env.NEXT_PUBLIC_LIVE === "1" ? "https://pharind.in/sitemap.xml" : undefined };
}
