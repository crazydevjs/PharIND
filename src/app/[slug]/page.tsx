import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquireButton } from "@/components/form/Enquiry";
import { Logo } from "@/components/Logo";
import { Page } from "@/components/Page";
import { PartnerBand } from "@/components/PartnerBand";
import { Action, Dosage, Indications, KeyFacts, Packs } from "@/components/product/Details";
import { More } from "@/components/product/More";
import { ProductHero } from "@/components/product/ProductHero";
import { SegmentPage } from "@/components/product/SegmentPage";
import { Toc, type TocItem } from "@/components/product/Toc";
import { PRODUCTS, SEGMENTS, productBySlug, type SegmentId } from "@/content/products";
import { SITE } from "@/content/site";
import { SEGMENT_PAGES } from "@/lib/path";

type Props = { params: Promise<{ slug: string }> };

// Products and the two category pages keep the addresses they have on the current site.
export const dynamicParams = false;
export const generateStaticParams = () => [...PRODUCTS.map((p) => ({ slug: p.slug })), ...SEGMENT_PAGES.map((slug) => ({ slug }))];

const segmentOf = (slug: string) => (SEGMENT_PAGES as readonly string[]).find((s) => s === slug) as SegmentId | undefined;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (p) return { title: `${p.name}: ${p.need}`, description: `${p.tagline}. ${p.contains}.`, openGraph: { images: [`/studio/${p.slug}.webp`] } };
  const s = segmentOf(slug);
  if (s) return { title: SEGMENTS[s].label, description: `PharInd products for ${SEGMENTS[s].need.toLowerCase()}.` };
  return {};
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const segment = segmentOf(slug);
  if (segment) return <SegmentPage id={segment} />;
  const p = productBySlug(slug);
  if (!p) notFound();

  const toc: TocItem[] = [
    { id: "packs", label: "Composition and packs" },
    { id: "indications", label: p.indications.title },
    ...(p.action ? [{ id: "action", label: p.action.title }] : []),
    { id: "dosage", label: "Dosage" },
  ];

  return (
    <Page>
      <div className="wrap print-only sheet-head">
        <Logo />
        <span className="text-slate">Product data sheet</span>
      </div>
      <ProductHero product={p} />
      <div className="border-b border-line max-md:pb-6 max-md:pt-1 md:py-7">
        <div className="wrap">
          <KeyFacts product={p} />
        </div>
      </div>
      <div className="wrap product-body">
        <div className="product-nav no-print">
          <Toc items={toc} />
          <div className="mt-9 max-lg:hidden">
            <EnquireButton slug={p.slug} className="btn btn-small">
              Send an enquiry
            </EnquireButton>
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-y-[clamp(4rem,7vw,7rem)]">
          <Packs product={p} />
          <Indications product={p} />
          <Action product={p} />
          <Dosage product={p} />
        </div>
      </div>
      <p className="wrap print-only border-t border-line pt-3">
        {SITE.legalName}, {SITE.corporateOffice.lines.join(" ")}. {SITE.email}, {SITE.phone}
      </p>
      <More product={p} />
      <PartnerBand />
    </Page>
  );
}
