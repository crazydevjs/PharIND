import type { Metadata } from "next";
import { Page } from "@/components/Page";
import { PageHead } from "@/components/PageHead";
import { PartnerBand } from "@/components/PartnerBand";
import { Catalogue } from "@/components/product/Catalogue";

export const metadata: Metadata = {
  title: "Products",
  description: "Antimalarials, antibiotics, anthelmintics, pain relief, cold and cough, nasal and digestive care from PharInd.",
};

export default function Products() {
  return (
    <Page>
      <PageHead title="Our products" lead="Ensuring better health through better products" />
      <Catalogue />
      <PartnerBand />
    </Page>
  );
}
