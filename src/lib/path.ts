import type { SegmentId } from "@/content/products";

/** Same page, ignoring the trailing slash. */
export const samePath = (a: string, b: string) => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");
export const productHref = (slug: string) => `/${slug}/`;

/** Two segments have pages of their own, as on the current site. The rest open the catalogue already filtered. */
export const SEGMENT_PAGES = ["antimalarial", "cold-cough-and-flu"] as const satisfies readonly SegmentId[];
export const segmentHref = (id: SegmentId) => ((SEGMENT_PAGES as readonly string[]).includes(id) ? `/${id}/` : `/products/#${id}`);
