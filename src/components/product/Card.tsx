"use client";

import Link from "next/link";
import { useEffect, useState, ViewTransition } from "react";
import type { Product } from "@/content/products";
import { productHref } from "@/lib/path";
import { scene } from "@/lib/studio";

/**
 * One product: its studio picture, name, what it is for and what is in it. The picture travels to the product page.
 * `late` is for cards near the foot of a page: they offer their picture only once the page has settled, or the picture
 * on the page being left would fly to a place that is off the screen.
 */
export function Card({ product: p, sizes, late }: { product: Product; sizes: string; late?: boolean }) {
  const [ready, setReady] = useState(!late);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1400);
    return () => clearTimeout(t);
  }, []);

  // Fetch the large picture as soon as someone reaches for the card, so it is there when the page opens.
  const reach = () => {
    const im = new Image();
    im.sizes = "(min-width: 64rem) 55vw, 100vw";
    im.srcset = scene(p.slug).srcSet;
  };

  return (
    <Link href={productHref(p.slug)} className="card" onPointerEnter={reach} onFocus={reach}>
      <ViewTransition name={ready ? `pack-${p.slug}` : undefined} share="pack" default="none">
        <span className="card-pic aspect-[4/3]">
          <img {...scene(p.slug)} sizes={sizes} alt="" loading="lazy" decoding="async" />
        </span>
      </ViewTransition>
      <span className="mt-4 block">
        <span className="card-line">
          <span className="t-h3" translate="no">
            <span className="card-name">{p.name}</span>
          </span>
          <span className="text-leaf-deep">{p.need}</span>
        </span>
        <span className="t-small mt-1 block text-slate">{p.contains}</span>
      </span>
    </Link>
  );
}
