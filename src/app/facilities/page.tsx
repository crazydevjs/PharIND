import type { Metadata } from "next";
import { DosageForms } from "@/components/DosageForms";
import { Facts } from "@/components/Facts";
import { Page } from "@/components/Page";
import { PageHead } from "@/components/PageHead";
import { PartnerBand } from "@/components/PartnerBand";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = {
  title: "Facilities",
  description: "A WHO-GMP approved plant for tablets, capsules, liquids, ointments and injectables, and a 10,000 sq. feet research and development hub.",
};

const PLANT = [
  { term: "Manufacturing plant", detail: "WHO-GMP approved" },
  { term: "Accreditation", detail: "ISO 9001:2000" },
  { term: "Research hub", detail: "10,000 sq. feet" },
  { term: "Contract manufacturing", detail: "In India and abroad" },
];

export default function FacilitiesPage() {
  return (
    <Page>
      <PageHead title="Facilities" lead="Our state-of-the-art facilities implement international cGMP to produce quality products, as required by the various regulatory bodies." />
      <div className="frame drift h-[clamp(300px,46vw,680px)]">
        <Photo id="facilities" first alt="A scientist in protective clothing works with a pipette and glass flasks" sizes="100vw" />
      </div>
      <div className="border-b border-line max-md:pb-6 max-md:pt-4">
        <Facts items={PLANT} row className="wrap md:py-7" />
      </div>

      <section className="wrap section" aria-labelledby="plant">
        <h2 className="t-h2 max-w-[23em]" id="plant">
          Our pharma unit manufactures tablets, capsules, liquids, ointments and injectables
        </h2>
        <div className="mt-[clamp(1.75rem,3vw,3rem)] grid gap-x-[clamp(3rem,6vw,6.5rem)] gap-y-6 lg:grid-cols-2">
          <div className="grid content-start gap-6">
            <p className="t-lead">The manufacturing plant is WHO-GMP approved and has obtained ISO 9001:2000 accreditation. It also caters to the needs of companies for contract manufacturing, both in India and abroad.</p>
          </div>
          <div className="grid content-start gap-5 text-slate">
            <p>We are capable of manufacturing a wide range of dosage forms, including oral solids, oral liquids, soft gelatin capsules and injectables. We have also demonstrated our ability to handle complex manufacturing processes. We handle products that require a specialized environment, among other things controlled-release pharmaceutical products and controlled humidity and temperature conditions.</p>
          </div>
        </div>
        <DosageForms className="mt-[clamp(2.75rem,5vw,4.5rem)] border-t border-line pt-9" />
      </section>

      <section className="bg-mist" aria-labelledby="rnd">
        <div className="wrap section">
          <div className="grid gap-x-[clamp(3rem,6vw,6.5rem)] gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <div className="frame blind drift aspect-[4/3] rounded-md lg:sticky lg:top-[calc(var(--bar-h)+2rem)] lg:aspect-[5/6] lg:max-h-[calc(100svh-var(--bar-h)-4rem)] lg:w-full">
              <Photo id="lab" alt="A gloved hand fills a sample tray with a pipette beside bottles of reagent" sizes="(min-width: 64rem) 48vw, 100vw" focus="60% 60%" />
            </div>
            <div>
              <h2 className="t-h2" id="rnd">
                Innovation is the key to success
              </h2>
              <p className="t-lead mt-6">PharInd views research and development as a vital component of business strategy that will provide us with a competitive advantage.</p>
              <div className="mt-6 grid gap-5 text-slate">
                <p>We have been consistently focusing on R&amp;D. Our R&amp;D facility houses a range of state-of-the-art equipment for formulation development, working on different dosage forms such as topical creams, ophthalmological preparations, nasal sprays, oral solids and liquid products. Many of the formulations developed by our R&amp;D are unique and now hold leading positions in their sub-therapeutic segments.</p>
                <p>The research centre primarily focuses on the development of new formulations, with an objective to introduce first-to-market products providing convenience and better patient compliance. We have been taking continuous initiatives towards technology absorption, adaptation and innovation, resulting in the upgrading of all our equipment to the latest technological developments in the field of research.</p>
              </div>
              <h3 className="t-h3 mt-12 border-t border-line pt-8">A 10,000&nbsp;sq.&nbsp;feet R&amp;D hub</h3>
              <div className="mt-4 grid gap-5 text-slate">
                <p>It is fully equipped with modern amenities and technology for accessing reference material, environmental monitoring, data collection and analysis, record keeping and archiving.</p>
                <p>Our team is provided with an environment that nurtures excellence and innovation, which is most essential to develop complex products. The R&amp;D team is completely involved in all projects, from concept to Phase IV studies tracking market acceptability and after-launch status.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap section grid items-center gap-x-[clamp(3rem,6vw,6.5rem)] gap-y-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" aria-label="Quality and safety">
        <div>
          <p className="t-statement">We believe that quality, compliance, environmental sustainability, health and safety are of paramount importance to our manufacturing operations.</p>
          <p className="t-lead mt-6 text-slate">Our compliance and safety initiatives help us to ensure the protection and security of the manufactured products, our employees and the environment.</p>
        </div>
        <div className="frame blind drift aspect-[4/3] rounded-md lg:aspect-square">
          <Photo id="research" alt="Plant extracts and glass flasks on a laboratory bench" sizes="(min-width: 64rem) 42vw, 100vw" />
        </div>
      </section>
      <PartnerBand />
    </Page>
  );
}
