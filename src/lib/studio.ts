import { CUTS } from "@/content/cuts";
import type { CartonId } from "@/content/cuts";

/** The studio picture of a product: all its cartons together. Sizes match the files in /public/studio. */
export const scene = (slug: string) => ({
  src: `/studio/${slug}-900.webp`,
  srcSet: `/studio/${slug}-480.webp 480w, /studio/${slug}-900.webp 900w, /studio/${slug}.webp 1800w`,
  width: 1800,
  height: 1200,
});

/** One carton on its own, with a transparent background. */
export function cut(art: CartonId) {
  const [width, height] = CUTS[art];
  return { src: `/studio/cut/${art}.webp`, width, height };
}
