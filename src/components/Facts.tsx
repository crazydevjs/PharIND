import { COUNTRY_COUNT } from "@/content/presence";
import { COMPANY } from "@/content/site";

/** What a buyer checks first. Every line comes from the company's own pages. */
export const FACTS = [
  { term: "Experience", detail: `${COMPANY.years} years` },
  { term: "Manufacturing plant", detail: "WHO-GMP approved" },
  { term: "Accreditation", detail: "ISO 9001:2000" },
  { term: "Research hub", detail: "10,000 sq. feet" },
  { term: "Our presence", detail: `${COUNTRY_COUNT} countries` },
] as const;

type Fact = { term: string; detail: string };

export function Facts({ items = FACTS, row, className = "" }: { items?: readonly Fact[]; row?: boolean; className?: string }) {
  return (
    <dl className={`facts ${row ? "facts-row" : ""} ${className}`}>
      {items.map((x) => (
        <div key={x.term}>
          <dt>{x.term}</dt>
          <dd>{x.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
