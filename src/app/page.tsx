import type { Metadata } from "next";
import Link from "next/link";
import { Facts } from "@/components/Facts";
import { Hero } from "@/components/home/Hero";
import { Panels } from "@/components/home/Panels";
import { Page } from "@/components/Page";
import { PartnerBand } from "@/components/PartnerBand";
import { Photo } from "@/components/Photo";
import { Card } from "@/components/product/Card";
import { WorldMap } from "@/components/WorldMap";
import { AFRICA_COUNT, COUNTRY_COUNT, REGIONS } from "@/content/presence";
import { PRODUCTS } from "@/content/products";
import { COMPANY } from "@/content/site";

export const metadata: Metadata = { title: { absolute: "PharInd Pharmaceuticals, Mumbai: global pharmaceutical manufacturing company" }, description: COMPANY.about };

export default function Home() {
  return (
    <Page>
      <Hero />
      <div className="border-b border-line max-md:pb-6 max-md:pt-4">
        <Facts row className="wrap md:py-7" />
      </div>

      <section className="wrap section grid gap-x-12 gap-y-7 lg:grid-cols-12" aria-labelledby="know">
        <h2 className="t-h2 lg:col-span-4" id="know">
          Know us better
        </h2>
        <div className="lg:col-span-8">
          <p className="t-statement">{COMPANY.about}</p>
          <div className="mt-8 grid gap-x-12 gap-y-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <p className="max-w-[34rem] text-slate">{COMPANY.portfolio}</p>
            <Link href="/about-us/" className="link justify-self-start whitespace-nowrap">
              More about PharInd
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap pb-(--section)" aria-labelledby="range">
        <div className="mb-[clamp(1.75rem,3vw,3rem)] flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="t-h2" id="range">
            Our products
          </h2>
          <Link href="/products/" className="link">
            View all products
          </Link>
        </div>
        <ul className="swipe grid gap-x-[clamp(16px,2vw,32px)] gap-y-[clamp(2rem,3.6vw,3.5rem)] sm:grid-cols-2 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <li key={p.slug}>
              <Card product={p} sizes="(min-width: 48rem) 30vw, (min-width: 40rem) 46vw, 80vw" />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist" aria-labelledby="innovation">
        <div className="wrap section grid items-center gap-x-[clamp(3rem,7vw,8rem)] gap-y-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="frame blind drift aspect-[5/4] rounded-md max-lg:order-2 lg:aspect-[6/7]">
            <Photo id="lab" sizes="(min-width: 64rem) 48vw, 100vw" alt="A gloved hand fills a sample tray with a pipette beside bottles of reagent" focus="60% 60%" />
          </div>
          <div>
            <h2 className="t-h2" id="innovation">
              We recognize that innovation is the key to success
            </h2>
            <p className="t-lead mt-6 text-slate">PharInd views research and development as a vital component of business strategy that will provide us with a competitive advantage.</p>
            <p className="mt-5 text-slate">Our state-of-the-art facilities implement international cGMP to produce quality products, as required by the various regulatory bodies. The plant also caters to the needs of companies for contract manufacturing, both in India and abroad.</p>
            <Link href="/facilities/" className="btn mt-9">
              See our facilities
            </Link>
          </div>
        </div>
      </section>

      <section className="on-leaf overflow-hidden bg-leaf" aria-labelledby="where">
        <div className="wrap pt-(--section)">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
            <h2 className="t-h2 lg:col-span-7" id="where">
              From Mumbai to {COUNTRY_COUNT} countries, {AFRICA_COUNT} of them in Africa
            </h2>
            <p className="lg:col-span-4 lg:col-start-9 lg:justify-self-end">
              <Link href="/our-presence/" className="link">
                See where we work
              </Link>
            </p>
          </div>
          <WorldMap className="mt-[clamp(1.5rem,3vw,3rem)]" />
          <dl className="grid gap-x-12 gap-y-6 border-t border-navy/25 pb-(--section) pt-8 sm:grid-cols-2 lg:grid-cols-[2.6fr_1.3fr_0.7fr_0.8fr]">
            {REGIONS.map((r) => (
              <div key={r.name} className={r.countries.length > 6 ? "sm:col-span-2 lg:col-span-1" : ""}>
                <dt className="font-medium text-leaf-deep">{r.name}</dt>
                <dd className="mt-1">{r.countries.map((c) => c.name).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="stand">
        <h2 className="t-h2 mb-[clamp(1.75rem,3vw,3rem)] max-w-[18em]" id="stand">
          What we stand for
        </h2>
        <Panels />
      </section>

      <PartnerBand />
    </Page>
  );
}
