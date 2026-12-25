"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { PRODUCTS, SEGMENTS, type SegmentId } from "@/content/products";
import { NAV, SITE } from "@/content/site";
import { SEGMENT_PAGES, productHref, samePath, segmentHref } from "@/lib/path";
import { scene } from "@/lib/studio";
import { EnquireButton } from "./form/Enquiry";
import { LanguageMenu } from "./LanguageMenu";
import { Logo } from "./Logo";
import { lockScroll } from "./SmoothScroll";

const SEGMENT_IDS = Object.keys(SEGMENTS) as SegmentId[];
const PRODUCT_PATHS = ["/products", ...SEGMENT_PAGES.map((s) => `/${s}`), ...PRODUCTS.map((p) => `/${p.slug}`)];

export function Header() {
  const path = usePathname();
  const [panel, setPanel] = useState(false);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);

  useEffect(() => {
    if (!panel && !mobile) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (panel) trigger.current?.focus();
      setPanel(false);
      setMobile(false);
    };
    const away = (e: Event) => !root.current?.contains(e.target as Node) && setPanel(false);
    document.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    return () => {
      document.removeEventListener("keydown", esc);
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
    };
  }, [panel, mobile]);

  useEffect(() => {
    if (!mobile) return;
    lockScroll(true);
    // Close it when the window grows wide enough for the full menu, which hides this one in CSS.
    const f = () => !document.getElementById("mobile-menu")?.getClientRects().length && setMobile(false);
    window.addEventListener("resize", f);
    return () => {
      window.removeEventListener("resize", f);
      lockScroll(false);
    };
  }, [mobile]);

  const hover = (open: boolean) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPanel(open), open ? 90 : 240);
  };
  const shut = () => {
    clearTimeout(timer.current);
    setPanel(false);
    setMobile(false);
  };
  const current = (href: string) => (samePath(path, href) ? ("page" as const) : undefined);

  return (
    <header ref={root} className="site-header" style={{ viewTransitionName: "site-header" }}>
      <div className="on-leaf hidden bg-leaf font-[450] text-navy nav:block">
        <div className="wrap t-small flex h-(--util-h) items-center justify-between">
          <p className="flex gap-7">
            <a className="quiet-link" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <a className="quiet-link" href={SITE.phoneHref}>
              {SITE.phone}
            </a>
          </p>
          <div className="flex items-center gap-7">
            <EnquireButton className="quiet-link h-(--util-h) min-[80rem]:hidden">Send an enquiry</EnquireButton>
            <LanguageMenu />
          </div>
        </div>
      </div>

      <div className="wrap flex h-(--bar-h) items-center justify-between gap-3 xs:gap-6">
        <Link href="/" onClick={shut} aria-label="PharInd home" aria-current={current("/")} className="block shrink-0">
          <Logo className="h-auto w-[114px] nav:w-[134px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center nav:flex">
          {NAV.map((n) =>
            n.href === "/products/" ? (
              <button
                key={n.href}
                ref={trigger}
                type="button"
                className="nav-item"
                aria-expanded={panel}
                aria-controls="products-panel"
                data-current={PRODUCT_PATHS.some((p) => samePath(path, p)) || undefined}
                onPointerEnter={hover(true)}
                onPointerLeave={hover(false)}
                onClick={() => {
                  clearTimeout(timer.current);
                  setPanel((v) => !v);
                }}
              >
                {n.label}
                <svg width="11" height="8" viewBox="0 0 11 8" aria-hidden className={`transition-transform duration-300 ${panel ? "rotate-180" : ""}`}>
                  <path d="m1.5 1.5 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            ) : (
              <Link key={n.href} href={n.href} className="nav-item" aria-current={current(n.href)} onClick={shut}>
                {n.label}
              </Link>
            ),
          )}
          <Link href="/partner-with-us/" className="btn btn-small ml-5" aria-current={current("/partner-with-us/")} onClick={shut}>
            Partner with us
          </Link>
        </nav>

        <div className="-mr-2.5 flex items-center nav:hidden">
          <LanguageMenu short />
          <button type="button" className="grid size-12 place-items-center" aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? "Close menu" : "Open menu"} onClick={() => setMobile((v) => !v)}>
            <svg width="26" height="20" viewBox="0 0 26 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className="burger" data-open={mobile || undefined}>
              <path d="M2 3h22" />
              <path d="M2 10h22" />
              <path d="M2 17h22" />
            </svg>
          </button>
        </div>
      </div>

      {panel && (
        <div id="products-panel" className="drop absolute inset-x-0 top-full hidden max-h-[calc(100vh-var(--head-h))] overflow-y-auto bg-white nav:block" data-lenis-prevent onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
          <div className="wrap grid grid-cols-[15.5rem_minmax(0,1fr)] gap-x-[clamp(2.5rem,5vw,5rem)] pb-10 pt-9">
            <div>
              <h2 className="text-slate">Therapeutic segments</h2>
              <ul className="mt-3">
                {SEGMENT_IDS.map((id) => (
                  <li key={id}>
                    <Link href={segmentHref(id)} className="quiet-link inline-block py-1.5" onClick={shut}>
                      {SEGMENTS[id].label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-baseline justify-between">
                <h2 className="text-slate">Our products</h2>
                <Link href="/products/" className="link" onClick={shut}>
                  View all products
                </Link>
              </div>
              <ul className="-mx-3 mt-3 grid grid-cols-3 gap-x-2 gap-y-1">
                {PRODUCTS.map((p) => (
                  <li key={p.slug}>
                    <Link href={productHref(p.slug)} aria-current={current(productHref(p.slug))} onClick={shut} className="group flex items-center gap-4 rounded-md p-3 transition-colors hover:bg-mist aria-[current=page]:bg-mist">
                      <Thumb slug={p.slug} className="size-[72px]" />
                      <ProductLine name={p.name} need={p.need} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {mobile && <MobileMenu current={current} shut={shut} />}
    </header>
  );
}

function Thumb({ slug, className }: { slug: string; className: string }) {
  const s = scene(slug);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/studio/${slug}-480.webp`} width={s.width} height={s.height} alt="" className={`shrink-0 rounded object-cover ${className}`} />;
}

function ProductLine({ name, need }: { name: string; need: string }) {
  return (
    <span className="min-w-0 leading-snug">
      <span className="block font-medium" translate="no">
        {name}
      </span>
      <span className="t-small block text-slate">{need}</span>
    </span>
  );
}

function MobileMenu({ current, shut }: { current: (h: string) => "page" | undefined; shut: () => void }) {
  return (
    <div id="mobile-menu" data-lenis-prevent className="menu-in fixed inset-x-0 bottom-0 top-(--bar-h) overflow-y-auto overscroll-contain bg-white nav:hidden">
      <div className="wrap flex min-h-full flex-col pb-10 pt-3">
        <nav aria-label="Main">
          <ul>
            {[...NAV, { href: "/partner-with-us/", label: "Partner with us" }].map((n) => (
              <li key={n.href} className="border-b border-line">
                <Link href={n.href} onClick={shut} aria-current={current(n.href)} className="t-h3 flex min-h-[60px] items-center justify-between gap-4 aria-[current=page]:text-leaf-deep">
                  {n.label}
                  <svg width="9" height="15" viewBox="0 0 9 15" aria-hidden>
                    <path d="m1.5 1.5 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mb-2 mt-9 text-slate">Our products</h2>
          <ul className="grid gap-x-6 xs:grid-cols-2">
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link href={productHref(p.slug)} onClick={shut} className="flex items-center gap-4 py-2">
                  <Thumb slug={p.slug} className="size-16" />
                  <ProductLine name={p.name} need={p.need} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-9 grid justify-items-start border-t border-line pt-5">
          <a className="link py-2" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
          <a className="link py-2" href={SITE.phoneHref}>
            {SITE.phone}
          </a>
        </p>
      </div>
    </div>
  );
}
