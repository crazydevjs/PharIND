import Link from "next/link";
import { COMPANY } from "@/content/site";
import { EnquireButton } from "./form/Enquiry";
import { Contact, Offices } from "./Offices";

/** Closes most pages: the invitation to distributors, and where to find the company. */
export function PartnerBand() {
  return (
    <section className="on-leaf no-print bg-leaf" aria-labelledby="partner-band">
      <div className="wrap section grid gap-x-[clamp(3rem,7vw,8rem)] gap-y-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <h2 className="t-h2" id="partner-band">
            {COMPANY.partner}
          </h2>
          <p className="t-lead mt-6 max-w-[38rem] text-slate">{COMPANY.partnerIntro}</p>
          <div className="btns mt-9">
            <Link href="/partner-with-us/" className="btn">
              Partner with us
            </Link>
            <EnquireButton className="btn btn-line">Send an enquiry</EnquireButton>
          </div>
        </div>
        <div className="lg:border-l lg:border-navy/25 lg:pl-[clamp(2rem,4vw,4.5rem)]">
          <Offices />
          <Contact className="mt-7 border-t border-navy/25 pt-5" />
        </div>
      </div>
    </section>
  );
}
