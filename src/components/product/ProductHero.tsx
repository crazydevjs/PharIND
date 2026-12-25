import { ViewTransition } from "react";
import { type Product } from "@/content/products";
import { scene } from "@/lib/studio";
import { EnquireButton } from "../form/Enquiry";
import { Crumbs } from "../PageHead";
import { PrintButton } from "./PrintButton";

export function ProductHero({ product: p }: { product: Product }) {
  return (
    <section className="product-hero">
      <Crumbs trail={[{ href: "/products/", label: "Products" }]} here={p.name} className="[grid-area:crumbs]" />
      <div className="[grid-area:pic] no-print">
        <ViewTransition name={`pack-${p.slug}`} share="pack" default="none">
          <div className="h-full overflow-hidden bg-wall">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...scene(p.slug)} sizes="(min-width: 64rem) 58vw, 100vw" alt={`${p.packs.map((x) => x.name).join(", ")}: the PharInd ${p.packs.length > 1 ? "packs" : "pack"}`} fetchPriority="high" className="h-full w-full object-cover" />
          </div>
        </ViewTransition>
      </div>
      <div className="rise self-center [grid-area:text]">
        <h1 className="t-h1" translate="no">
          {p.name}
        </h1>
        <p className="t-h3 mt-3 text-leaf-deep" style={{ "--i": 1 } as React.CSSProperties}>
          {p.need}
        </p>
        <p className="t-lead mt-5 max-w-[31rem]" style={{ "--i": 2 } as React.CSSProperties}>
          {p.tagline}
        </p>
        <p className="mt-3 max-w-[31rem] text-slate" style={{ "--i": 3 } as React.CSSProperties}>
          {p.contains}
        </p>
        <div className="btns no-print mt-8" style={{ "--i": 4 } as React.CSSProperties}>
          <EnquireButton slug={p.slug}>Send an enquiry</EnquireButton>
          <PrintButton className="btn btn-line" />
        </div>
      </div>
    </section>
  );
}
