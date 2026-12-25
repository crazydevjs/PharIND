"use client";

import Link from "next/link";
import { addTransitionType, startTransition, useEffect, useRef, useState, ViewTransition } from "react";
import { FORM_LABELS, PRODUCTS, SEGMENTS, formsOf, type Product, type SegmentId } from "@/content/products";
import type { FormId } from "@/content/site";
import { productHref } from "@/lib/path";
import { cut } from "@/lib/studio";
import { amounts } from "@/lib/text";
import { Card } from "./Card";

const IDS = Object.keys(SEGMENTS) as SegmentId[];
const FORMS = Object.keys(FORM_LABELS) as FormId[];
const isSegment = (s: string): s is SegmentId => (IDS as string[]).includes(s);

/** Cards only rearrange themselves when the filter changes. During a change of page they stay part of the page. */
const onFilter = (name: string) => ({ filter: name, default: "none" });

/** The whole range, by segment and dosage form, as pictures or as a table. The segment is kept in the address, so a filtered view can be shared. */
export function Catalogue() {
  const [segment, setSegment] = useState<SegmentId | "">("");
  const [form, setForm] = useState<FormId | "">("");
  const [table, setTable] = useState(false);
  const chips = useRef<HTMLDivElement>(null);

  const change = (f: () => void) =>
    startTransition(() => {
      addTransitionType("filter");
      f();
    });

  useEffect(() => {
    const read = () => {
      const h = location.hash.slice(1);
      change(() => setSegment(isSegment(h) ? h : ""));
    };
    if (location.hash) read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);

  // On phones the filters slide sideways: keep the chosen one in view.
  useEffect(() => {
    const row = chips.current!;
    const on = row.querySelector<HTMLElement>("[aria-pressed=true]");
    if (on && row.scrollWidth > row.clientWidth) row.scrollTo({ left: on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2, behavior: "smooth" });
  }, [segment]);

  const pick = (id: SegmentId | "") => {
    history.replaceState(null, "", id ? `#${id}` : location.pathname);
    change(() => setSegment(id));
  };
  const reset = () => {
    history.replaceState(null, "", location.pathname);
    change(() => {
      setSegment("");
      setForm("");
    });
  };

  const list = PRODUCTS.filter((p) => (!segment || p.segment.includes(segment)) && (!form || formsOf(p).includes(form)));

  return (
    <div className="wrap pb-(--section)">
      <div className="grid gap-x-10 gap-y-5 border-t border-line pt-6 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div ref={chips} role="group" aria-label="Filter by therapeutic segment" className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) py-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
          <button type="button" className="chip" aria-pressed={!segment} onClick={() => pick("")}>
            All products
          </button>
          {IDS.map((id) => (
            <button key={id} type="button" className="chip" aria-pressed={segment === id} onClick={() => pick(id)}>
              {SEGMENTS[id].label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 lg:justify-end lg:self-start">
          <label className="relative max-sm:flex-auto">
            <span className="sr-only">Dosage form</span>
            <select className="field !min-h-12 appearance-none !py-2 !pr-10 max-sm:!pl-3.5 max-sm:!pr-8 max-sm:!text-base" value={form} onChange={(e) => change(() => setForm(e.target.value as FormId | ""))}>
              <option value="">All dosage forms</option>
              {FORMS.map((f) => (
                <option key={f} value={f}>
                  {FORM_LABELS[f]}
                </option>
              ))}
            </select>
            <svg className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" width="12" height="8" viewBox="0 0 11 8" aria-hidden>
              <path d="m1.5 1.5 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </label>
          <div className="switch max-sm:flex-auto" role="group" aria-label="Show as">
            <button type="button" aria-pressed={!table} onClick={() => change(() => setTable(false))}>
              Pictures
            </button>
            <button type="button" aria-pressed={table} onClick={() => change(() => setTable(true))}>
              Table
            </button>
          </div>
        </div>
      </div>

      <p className="mb-6 mt-7 text-slate" aria-live="polite">
        <Count n={list.length} packs={list.reduce((n, p) => n + p.packs.length, 0)} />
      </p>

      {list.length === 0 ? (
        <div className="rounded-md bg-mist px-6 py-10">
          <p className="t-h3">No product matches both choices.</p>
          <button type="button" className="link mt-3" onClick={reset}>
            Show all products
          </button>
        </div>
      ) : table ? (
        <PackTable list={list} />
      ) : (
        <Cards list={list} />
      )}
    </div>
  );
}

function Count({ n, packs }: { n: number; packs: number }) {
  return (
    <>
      {n} {n === 1 ? "product" : "products"}, {packs} {packs === 1 ? "pack" : "packs"}
    </>
  );
}

export function Cards({ list }: { list: Product[] }) {
  return (
    <ul className="grid gap-x-[clamp(16px,2vw,32px)] gap-y-[clamp(2.25rem,3.6vw,3.5rem)] sm:grid-cols-2 md:grid-cols-3">
      {list.map((p) => (
        <ViewTransition key={p.slug} enter={onFilter("tile-in")} exit={onFilter("tile-out")} update={onFilter("tile")} default="none">
          <li>
            <Card product={p} sizes="(min-width: 48rem) 30vw, (min-width: 40rem) 46vw, 92vw" />
          </li>
        </ViewTransition>
      ))}
    </ul>
  );
}

/** Every pack on one line, the way a buyer compares a range. */
function PackTable({ list }: { list: Product[] }) {
  return (
    <ViewTransition enter={onFilter("tile-in")} exit={onFilter("tile-out")} default="none">
      <table className="sheet stack packs">
        <caption className="sr-only">Packs with composition, dosage form and pack size</caption>
        <thead>
          <tr>
            <th scope="col" className="w-[27%]">
              Pack
            </th>
            <th scope="col" className="w-[33%]">
              Composition
            </th>
            <th scope="col">Dosage form</th>
            <th scope="col">Pack size</th>
            <th scope="col">For</th>
          </tr>
        </thead>
        <tbody>
          {list.flatMap((p) =>
            p.packs.map((x) => (
              <tr key={x.art}>
                <th scope="row">
                  <Link href={productHref(p.slug)} className="group flex items-center gap-4">
                    <span className="grid size-16 shrink-0 place-items-center">
                      <img {...cut(x.art)} alt="" loading="lazy" className="max-h-16 w-auto object-contain" />
                    </span>
                    <span className="font-medium underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-leaf" translate="no">
                      {x.name}
                    </span>
                  </Link>
                </th>
                <td className="t-small md:!pt-[1.15rem]">
                  {x.per && <span className="text-slate">{x.per}: </span>}
                  {amounts(x.contains.join(", "))}
                </td>
                <td className="md:!pt-[1.15rem]">{x.label}</td>
                <td className="md:!pt-[1.15rem]">{x.size}</td>
                <td className="text-slate md:!pt-[1.15rem]">{p.need}</td>
              </tr>
            )),
          )}
        </tbody>
      </table>
    </ViewTransition>
  );
}

