import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { PageHead } from "@/components/PageHead";
import { PartnerBand } from "@/components/PartnerBand";
import { PresenceExplorer } from "@/components/PresenceExplorer";
import { AFRICA_COUNT, COUNTRY_COUNT } from "@/content/presence";

export const metadata: Metadata = {
  title: "Our presence",
  description: `PharInd products reach ${COUNTRY_COUNT} countries from Mumbai, ${AFRICA_COUNT} of them in Africa.`,
};

export default function PresencePage() {
  return (
    <Page>
      <div className="overflow-hidden bg-mist">
        <PageHead title="Our presence" lead={`From Mumbai to ${COUNTRY_COUNT} countries, ${AFRICA_COUNT} of them in Africa. Making medicines available to every corner of Africa.`} />
        <PresenceExplorer />
      </div>
      <PartnerBand />
    </Page>
  );
}
