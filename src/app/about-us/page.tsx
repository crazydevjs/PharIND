import type { Metadata } from "next";
import Link from "next/link";
import { DosageForms } from "@/components/DosageForms";
import { FACTS, Facts } from "@/components/Facts";
import { Page } from "@/components/Page";
import { PageHead } from "@/components/PageHead";
import { PartnerBand } from "@/components/PartnerBand";
import { Photo } from "@/components/Photo";
import { COMPANY } from "@/content/site";

export const metadata: Metadata = { title: "About us", description: COMPANY.about };

export default function AboutPage() {
  return (
    <Page>
      <PageHead title="Know us better" lead={COMPANY.about} />
      <div className="frame bg-wall">
        <picture>
          <source media="(max-width: 47.99rem)" srcSet="/studio/range-tall-540.webp 540w, /studio/range-tall.webp 1080w" sizes="100vw" width={1080} height={1350} />
          <img
            src="/studio/range-1600.webp"
            srcSet="/studio/range-1000.webp 1000w, /studio/range-1600.webp 1600w, /studio/range.webp 2560w"
            sizes="100vw"
            width={2560}
            height={1200}
            alt="All eighteen PharInd packs laid out in rows, seen from above"
            className="w-full"
          />
        </picture>
      </div>

      <section className="wrap section" aria-labelledby="portfolio">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-4" id="portfolio">
            What we make
          </h2>
          <p className="t-statement lg:col-span-8">{COMPANY.portfolio}</p>
        </div>
        <DosageForms className="mt-[clamp(2.75rem,5vw,4.5rem)] border-t border-line pt-9" />
      </section>

      <section className="on-leaf bg-leaf" aria-label="Mission and vision">
        <div className="wrap section grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div>
            <h2 className="t-lead font-medium">Our mission</h2>
            <p className="t-h2 mt-4">{COMPANY.mission}</p>
          </div>
          <div className="lg:border-l lg:border-navy/25 lg:pl-[clamp(2rem,4vw,4.5rem)]">
            <h2 className="t-lead font-medium">Our vision</h2>
            <p className="t-h2 mt-4">{COMPANY.vision}</p>
          </div>
        </div>
      </section>

      <section className="wrap section grid items-center gap-x-[clamp(3rem,7vw,8rem)] gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" aria-labelledby="glance">
        <div>
          <h2 className="t-h2" id="glance">
            {COMPANY.years} years of experience
          </h2>
          <Facts items={FACTS.slice(1)} className="mt-8" />
          <p className="mt-9 flex flex-wrap gap-x-9 gap-y-2">
            <Link href="/facilities/" className="link py-2">
              See our facilities
            </Link>
            <Link href="/our-presence/" className="link py-2">
              See where we work
            </Link>
          </p>
        </div>
        <div className="frame blind drift aspect-[4/3] rounded-md lg:aspect-[7/6]">
          <Photo id="about" alt="A businessman smiles at his phone with a coffee in his hand" sizes="(min-width: 64rem) 85vw, 160vw" focus="76% 50%" />
        </div>
      </section>

      <PartnerBand />
    </Page>
  );
}
