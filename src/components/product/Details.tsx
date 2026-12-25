import { SEGMENTS, formNames, type DoseTable, type Pack, type Product } from "@/content/products";
import { cut } from "@/lib/studio";
import { amounts } from "@/lib/text";
import { Facts } from "../Facts";
import { Photo } from "../Photo";

/** "Paracetamol 500 mg" is set as name and amount, like the composition panel on the carton. */
const split = (text: string) => text.match(/^([A-Z][A-Za-z ]+?) (\d[\d.]* mg)$/);

export function KeyFacts({ product: p }: { product: Product }) {
  const sizes = [...new Set(p.packs.map((x) => x.size))];
  return (
    <Facts
      row
      items={[
        { term: "Drug class", detail: p.drugClass },
        { term: p.segment.length > 1 ? "Therapeutic segments" : "Therapeutic segment", detail: p.segment.map((s) => SEGMENTS[s].label).join("; ") },
        { term: formNames(p).length > 1 ? "Dosage forms" : "Dosage form", detail: formNames(p).join(", ") },
        { term: sizes.length > 1 ? "Pack sizes" : "Pack size", detail: sizes.join(", ") },
      ]}
    />
  );
}

export function Packs({ product: p }: { product: Product }) {
  return (
    <section id="packs" aria-labelledby="packs-title">
      <h2 className="t-h2" id="packs-title">
        Composition and packs
      </h2>
      <ul className="mt-8 border-b border-line">
        {p.packs.map((x) => (
          <PackRow key={x.art} pack={x} />
        ))}
      </ul>
    </section>
  );
}

function PackRow({ pack: x }: { pack: Pack }) {
  return (
    <li className="keep grid grid-cols-[88px_minmax(0,1fr)] items-start gap-x-6 gap-y-4 border-t border-line py-7 md:grid-cols-[148px_minmax(0,1fr)_minmax(0,1.25fr)] md:gap-x-9">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...cut(x.art)} alt={`${x.name} carton`} loading="lazy" className="mx-auto max-h-[104px] w-auto object-contain md:max-h-[158px]" />
      <div className="md:pt-1">
        <h3 className="t-h3" translate="no">
          {x.name}
        </h3>
        <p className="mt-1.5">{x.label}</p>
        <p className="text-slate">{x.size}</p>
        {x.note && <p className="t-small mt-2 text-slate">{x.note}</p>}
      </div>
      <div className="col-span-2 md:col-span-1 md:pt-1.5">
        {x.per && <p className="t-small mb-1 text-slate">{x.per}</p>}
        <ul className="grid gap-y-2">
          {x.contains.map((t) => {
            const m = split(t);
            return (
              <li key={t} className="flex items-baseline justify-between gap-6">
                <span>{m ? m[1] : amounts(t)}</span>
                {m && <span className="shrink-0 font-medium tabular-nums">{amounts(m[2])}</span>}
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

export function Indications({ product: p }: { product: Product }) {
  const { title, lead, items, more } = p.indications;
  const short = (list: string[]) => list.length > 3 && list.every((t) => t.length < 46);
  return (
    <section id="indications" aria-labelledby="indications-title">
      <div className="frame blind drift no-print mb-[clamp(2.5rem,5vw,4.5rem)] aspect-[16/10] rounded-md sm:aspect-[21/10]">
        <Photo id={p.photos.wide} alt={p.photos.wideAlt} sizes="(min-width: 64rem) 66vw, 100vw" />
      </div>
      <h2 className="t-h2" id="indications-title">
        {title}
      </h2>
      {lead && <p className="t-lead mt-5 max-w-[44rem]">{lead}</p>}
      <Marks items={items} columns={short(items)} />
      {more && (
        <>
          <p className="mt-9 max-w-[44rem] font-medium">{more.lead}</p>
          <Marks items={more.items} columns={short(more.items)} />
        </>
      )}
    </section>
  );
}

export function Marks({ items, columns }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={`marks mt-6 grid gap-x-10 gap-y-3 ${columns ? "sm:grid-cols-2" : "max-w-[46rem]"}`}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function Action({ product: p }: { product: Product }) {
  if (!p.action) return null;
  const { title, items, ordered } = p.action;
  return (
    <section id="action" aria-labelledby="action-title">
      <h2 className="t-h2" id="action-title">
        {title}
      </h2>
      {items.some((i) => i.name) ? (
        <dl className="mt-8 grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {items.map((i) => (
            <div key={i.name} className="keep">
              <dt className="t-h3">
                {i.name}
                {i.latin && <em className="t-small mt-0.5 block font-normal text-slate">{i.latin}</em>}
              </dt>
              <dd className="mt-2">{i.text}</dd>
            </div>
          ))}
        </dl>
      ) : ordered ? (
        <ol className="mt-8 grid max-w-[46rem] gap-6">
          {items.map((i, n) => (
            <li key={i.text} className="keep grid grid-cols-[2.6rem_minmax(0,1fr)] items-start">
              <span className="t-h3 text-leaf-deep" aria-hidden>
                {n + 1}
              </span>
              <p>{i.text}</p>
            </li>
          ))}
        </ol>
      ) : (
        <div className="mt-6 grid max-w-[46rem] gap-5">
          {items.map((i) => (
            <p key={i.text}>{i.text}</p>
          ))}
        </div>
      )}
    </section>
  );
}

export function Dosage({ product: p }: { product: Product }) {
  return (
    <section id="dosage" aria-labelledby="dosage-title">
      <h2 className="t-h2" id="dosage-title">
        Dosage
      </h2>
      {p.regimen && <Regimen regimen={p.regimen} />}
      <div className="mt-8 grid gap-12">
        {p.dosage.map((d) => (
          <Table key={d.title} table={d} single={p.dosage.length === 1} />
        ))}
      </div>
      <p className="mt-9 rounded-md bg-mist px-6 py-4 font-medium">Always follow your doctor’s instructions carefully.</p>
    </section>
  );
}

function Table({ table: d, single }: { table: DoseTable; single: boolean }) {
  return (
    <div>
      {!single && <h3 className="t-h3 mb-4">{d.title}</h3>}
      {d.composition && <p className="mb-4 text-slate">{d.composition}</p>}
      <table className="sheet stack">
        <caption className="sr-only">{d.title}: dose by patient or condition</caption>
        <thead>
          <tr>
            <th scope="col" className="w-[46%]">
              Patient or condition
            </th>
            <th scope="col" className="w-[24%]">
              Dose
            </th>
            <th scope="col">How often</th>
          </tr>
        </thead>
        <tbody>
          {d.rows.map((r) => (
            <tr key={r.who + r.dose}>
              <th scope="row">{amounts(r.who)}</th>
              <td className="font-medium" colSpan={r.when ? 1 : 2}>
                {amounts(r.dose)}
              </td>
              {r.when && <td className="text-slate">{amounts(r.when)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {d.notes && (
        <ul className="mt-5 grid max-w-[46rem] gap-2.5 text-slate">
          {d.notes.map((n) => (
            <li key={n}>{amounts(n)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Six doses over 60 hours. Each disc is one tablet. */
function Regimen({ regimen: r }: { regimen: NonNullable<Product["regimen"]> }) {
  return (
    <>
      <p className="t-lead mt-5 max-w-[40rem]">Six doses over 60 hours, by body weight. Each disc is one tablet.</p>
      <table className="regimen sheet relative mt-8">
        <caption className="sr-only">Number of tablets at each dose, by body weight</caption>
        <thead>
          <tr>
            <th scope="col">Weight</th>
            {r.hours.map((h) => (
              <th key={h} scope="col" className="text-center">
                {h === 0 ? "Start" : `${h} h`}
              </th>
            ))}
            <th scope="col" className="!pr-0 text-right">
              In total
            </th>
          </tr>
        </thead>
        <tbody>
          {r.rows.map((x) => (
            <tr key={x.weight}>
              <th scope="row" className="!font-medium">
                {x.weight}
              </th>
              {r.hours.map((h) => (
                <td key={h}>
                  <span className="mx-auto grid w-fit grid-cols-2 gap-1" aria-hidden>
                    {Array.from({ length: x.perDose }, (_, i) => (
                      <span key={i} className={`relative size-[18px] rounded-full bg-leaf-deep after:absolute after:inset-y-[3px] after:left-1/2 after:w-[1.5px] after:-translate-x-1/2 after:bg-white/85 ${x.perDose === 1 ? "col-span-2" : x.perDose === 3 && i === 2 ? "col-span-2 mx-auto" : ""}`} />
                    ))}
                  </span>
                  <span className="sr-only">
                    {x.perDose} {x.perDose === 1 ? "tablet" : "tablets"}
                  </span>
                </td>
              ))}
              <td className="whitespace-nowrap !pr-0 text-right font-medium">{x.total} tablets</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
