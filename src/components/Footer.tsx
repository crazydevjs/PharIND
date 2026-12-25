import Link from "next/link";
import { PRODUCTS, SEGMENTS, type SegmentId } from "@/content/products";
import { COMPANY, NAV, SITE } from "@/content/site";
import { productHref, segmentHref } from "@/lib/path";
import { Logo } from "./Logo";

const HEAD = "mb-3 text-base font-medium text-leaf-deep";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-x-10 gap-y-12 pb-14 pt-[clamp(3.5rem,6vw,5.5rem)] grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.35fr_1.35fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo className="h-auto w-[164px]" />
          <p className="mt-6 max-w-[24ch] text-slate">{COMPANY.reach}</p>
          <p className="mt-6 grid justify-items-start">
            <a className="foot-link quiet-link" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <a className="foot-link quiet-link" href={SITE.phoneHref}>
              {SITE.phone}
            </a>
          </p>
        </div>
        <nav aria-label="Company">
          <h2 className={HEAD}>Company</h2>
          <ul>
            {[...NAV, { href: "/partner-with-us/", label: "Partner with us" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="foot-link quiet-link">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Therapeutic segments">
          <h2 className={HEAD}>Therapeutic segments</h2>
          <ul>
            {(Object.keys(SEGMENTS) as SegmentId[]).map((id) => (
              <li key={id}>
                <Link href={segmentHref(id)} className="foot-link quiet-link">
                  {SEGMENTS[id].label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Products" className="col-span-2 lg:col-span-1">
          <h2 className={HEAD}>Products</h2>
          <ul className="columns-2 gap-8 [&>li]:break-inside-avoid" translate="no">
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link href={productHref(p.slug)} className="foot-link quiet-link">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="bg-navy text-base text-white/85">
        <p className="wrap py-5">
          © {new Date().getFullYear()} <span className="text-leaf">{SITE.legalName}</span> All rights reserved.
        </p>
      </div>
    </footer>
  );
}
