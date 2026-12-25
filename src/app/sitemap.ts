import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/content/products";
import { NAV } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", ...NAV.map((n) => n.href), "/partner-with-us/", "/antimalarial/", "/cold-cough-and-flu/", ...PRODUCTS.map((p) => `/${p.slug}/`)];
  return pages.map((path) => ({ url: `https://pharind.in${path}` }));
}
