import type { Metadata } from "next";
import { PartnerForm } from "@/components/form/PartnerForm";
import { Contact, Offices } from "@/components/Offices";
import { Page } from "@/components/Page";
import { Crumbs } from "@/components/PageHead";
import { Photo } from "@/components/Photo";
import { COMPANY } from "@/content/site";

export const metadata: Metadata = { title: "Partner with us", description: COMPANY.partnerIntro };

export default function PartnerPage() {
  return (
    <Page>
      <div className="wrap grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-12 pb-(--section) pt-[clamp(1.25rem,0.9rem+1.4vw,2.25rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div>
          <Crumbs here="Partner with us" />
          <h1 className="t-h1 mt-[clamp(2rem,1rem+4vw,4.75rem)]">Partner with us</h1>
          <p className="t-lead mt-6 max-w-[36rem] text-slate">{COMPANY.partnerIntro}</p>
          <div className="frame mt-10 hidden aspect-[16/10] rounded-md lg:block">
            <Photo id="know" alt="A businessman in a bright office" sizes="50vw" focus="78% 50%" />
          </div>
        </div>
        <div className="rounded-lg bg-mist p-[clamp(1.25rem,3.4vw,3rem)] max-lg:-mx-[calc(var(--gutter)*0.4)] lg:mt-[clamp(2rem,1rem+3vw,4rem)] lg:self-start">
          <h2 className="t-h3 mb-6">Tell us about your company and market</h2>
          <PartnerForm />
        </div>
      </div>
      <section className="border-t border-line" aria-labelledby="reach-us">
        <div className="wrap grid gap-x-12 gap-y-9 py-[clamp(3.5rem,6vw,6rem)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h2" id="reach-us">
              Reach us directly
            </h2>
            <Contact className="mt-5" />
          </div>
          <Offices className="lg:col-span-7 lg:col-start-6" />
        </div>
      </section>
    </Page>
  );
}
