import Link from "next/link";
import { ViewTransition } from "react";
import { SEGMENTS, productsIn, type Product, type SegmentId } from "@/content/products";
import { productHref, segmentHref } from "@/lib/path";
import { scene } from "@/lib/studio";
import { EnquireButton } from "../form/Enquiry";
import { Page } from "../Page";
import { PageHead } from "../PageHead";
import { PartnerBand } from "../PartnerBand";

/** One therapeutic segment, with each product given a full row. */
export function SegmentPage({ id }: { id: SegmentId }) {
  const list = productsIn(id);
  const rest = (Object.keys(SEGMENTS) as SegmentId[]).filter((s) => s !== id);
  return (
    <Page>
      <PageHead title={SEGMENTS[id].label} trail={[{ href: "/products/", label: "Products" }]} lead={`${list.length} products for ${SEGMENTS[id].need.toLowerCase()}, from PharInd.`} />
      <div className="wrap grid gap-y-[clamp(3.5rem,7vw,7.5rem)] pb-(--section)">
        {list.map((p, i) => (
          <Row key={p.slug} product={p} flip={i % 2 === 1} first={i === 0} />
        ))}
      </div>
      <section className="border-t border-line" aria-labelledby="other-segments">
        <div className="wrap grid gap-x-12 gap-y-6 py-[clamp(3rem,5vw,5rem)] lg:grid-cols-12">
          <h2 className="t-h3 lg:col-span-4" id="other-segments">
            Other therapeutic segments
          </h2>
          <ul className="flex flex-wrap gap-x-9 gap-y-1 lg:col-span-8">
            {rest.map((s) => (
              <li key={s}>
                <Link href={segmentHref(s)} className="link inline-block py-2">
                  {SEGMENTS[s].label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PartnerBand />
    </Page>
  );
}

function Row({ product: p, flip, first }: { product: Product; flip: boolean; first: boolean }) {
  return (
    <article className={`grid items-center gap-x-[clamp(2.5rem,5vw,6rem)] gap-y-7 ${flip ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]" : "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"}`}>
      <Link href={productHref(p.slug)} className={`card ${flip ? "lg:order-2" : ""}`} aria-hidden tabIndex={-1}>
        <ViewTransition name={`pack-${p.slug}`} share="pack" default="none">
          <span className="card-pic aspect-[3/2]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...scene(p.slug)} sizes="(min-width: 64rem) 55vw, 100vw" alt="" loading={first ? "eager" : "lazy"} />
          </span>
        </ViewTransition>
      </Link>
      <div>
        <h2 className="t-h2 text-navy" translate="no">
          {p.name}
        </h2>
        <p className="t-lead mt-3 text-leaf-deep">{p.need}</p>
        <p className="mt-4 max-w-[32rem]">{p.contains}</p>
        <ul className="t-small mt-6 border-b border-line">
          {p.packs.map((x) => (
            <li key={x.art} className="flex justify-between gap-6 border-t border-line py-2.5">
              <span translate="no">{x.name}</span>
              <span className="text-right text-slate">{x.size}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link href={productHref(p.slug)} className="btn">
            View product
          </Link>
          <EnquireButton slug={p.slug} className="link min-h-12">
            Send an enquiry
          </EnquireButton>
        </div>
      </div>
    </article>
  );
}
