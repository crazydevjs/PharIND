import Link from "next/link";
import { COMPANY } from "@/content/site";
import { Daylight } from "./Daylight";

export function Hero() {
  return (
    <section className="hero on-leaf">
      <Daylight />
      <div className="wrap hero-text rise">
        <h1 className="t-display max-w-[13.5em]">{COMPANY.headline}</h1>
        <p className="hero-lead t-lead mt-[clamp(1rem,2.4vh,1.6rem)] max-w-[29rem]" style={{ "--i": 1 } as React.CSSProperties}>
          An India-based company with its headquarters in Mumbai, catering to a wide range of products across segments and dosage forms.
        </p>
        <p className="btns mt-[clamp(1.4rem,3.4vh,2.25rem)]" style={{ "--i": 2 } as React.CSSProperties}>
          <Link href="/products/" className="btn">
            View our products
          </Link>
          <Link href="/partner-with-us/" className="btn btn-line">
            Partner with us
          </Link>
        </p>
      </div>
    </section>
  );
}
