"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { PRODUCTS, SEGMENTS, productBySlug, type SegmentId } from "@/content/products";
import { SITE } from "@/content/site";
import { lockScroll } from "../SmoothScroll";
import { Result, SelectField, TextArea, TextField } from "./fields";
import { useSend } from "./useSend";

const Ctx = createContext<(slug?: string) => void>(() => {});
export const useEnquiry = () => useContext(Ctx);

/** A button that opens the enquiry form, with the product already chosen when `slug` is given. */
export function EnquireButton({ slug, children, className = "btn" }: { slug?: string; children: ReactNode; className?: string }) {
  const open = useEnquiry();
  return (
    <button type="button" className={className} onClick={() => open(slug)}>
      {children}
    </button>
  );
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [slug, setSlug] = useState<string>();
  const [round, setRound] = useState(0);

  const open = useCallback((s?: string) => {
    setSlug(s);
    setRound((n) => n + 1);
    dialog.current?.showModal();
    lockScroll(true);
  }, []);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const d = dialog.current!;
    const onClose = () => lockScroll(false);
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  return (
    <Ctx value={open}>
      {children}
      <dialog
        ref={dialog}
        className="enquiry"
        aria-labelledby="enquiry-title"
        data-lenis-prevent
        onPointerDown={(e) => e.target === e.currentTarget && close()}
      >
        <div className="flex min-h-full flex-col px-6 pb-8 pt-7 sm:px-10">
          <div className="mb-7 flex items-start justify-between gap-6">
            <h2 className="t-h2" id="enquiry-title">
              Send an enquiry
            </h2>
            <button type="button" className="-mr-2 -mt-1 grid size-12 shrink-0 place-items-center rounded-md hover:bg-mist" onClick={close} aria-label="Close enquiry form">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                <path d="m3 3 14 14M17 3 3 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <EnquiryForm key={round} slug={slug} />
          <p className="mt-auto pt-10 text-slate">
            Or reach us at{" "}
            <a className="link text-navy" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>{" "}
            or{" "}
            <a className="link whitespace-nowrap text-navy" href={SITE.phoneHref}>
              {SITE.phone}
            </a>
          </p>
        </div>
      </dialog>
    </Ctx>
  );
}

function EnquiryForm({ slug }: { slug?: string }) {
  const start = slug ? productBySlug(slug) : undefined;
  const [segment, setSegment] = useState<SegmentId | "">(start?.segment[0] ?? "");
  const [product, setProduct] = useState(start?.name ?? "");
  const choices = useMemo(() => (segment ? PRODUCTS.filter((p) => p.segment.includes(segment)) : PRODUCTS), [segment]);
  const f = useSend((v) => (v.Product ? `Enquiry about ${v.Product}` : "Enquiry from pharind.in"));

  if (f.status === "sent") return <Result status="sent" onAgain={f.reset} />;
  const shared = { errors: f.errors, onLeave: f.onBlur };

  return (
    <form ref={f.form} onSubmit={f.onSubmit} noValidate className="grid gap-5">
      <TextField name="Name" label="Name" autoComplete="name" {...shared} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField name="Email" label="Email" type="email" autoComplete="email" inputMode="email" {...shared} />
        <TextField name="Mobile" label="Mobile" type="tel" autoComplete="tel" inputMode="tel" {...shared} />
      </div>
      {/* The mail carries the category's name, not its id. */}
      <input type="hidden" name="Product category" value={segment && SEGMENTS[segment].label} />
      <SelectField
        label="Product category"
        value={segment}
        onChange={(e) => {
          const next = e.target.value as SegmentId | "";
          setSegment(next);
          const list = next ? PRODUCTS.filter((p) => p.segment.includes(next)) : PRODUCTS;
          setProduct(list.length === 1 ? list[0].name : "");
        }}
      >
        <option value="">Any category</option>
        {Object.entries(SEGMENTS).map(([id, s]) => (
          <option key={id} value={id}>
            {s.label}
          </option>
        ))}
      </SelectField>
      <SelectField label="Product" name="Product" value={product} onChange={(e) => setProduct(e.target.value)}>
        <option value="">Not decided yet</option>
        {choices.map((p) => (
          <option key={p.slug} value={p.name} translate="no">
            {p.name}
          </option>
        ))}
      </SelectField>
      <TextArea name="Message" label="Message" rows={4} {...shared} />
      <button className="btn w-full" disabled={f.status === "sending"}>
        {f.status === "sending" ? "Sending" : "Send enquiry"}
      </button>
      <Result status={f.status} />
    </form>
  );
}
