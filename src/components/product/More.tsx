import Link from "next/link";
import { PRODUCTS, type Product } from "@/content/products";
import { Card } from "./Card";

/** Three other products: first those for the same need, then the rest of the range. */
export function More({ product: p }: { product: Product }) {
  const others = PRODUCTS.filter((x) => x.slug !== p.slug);
  const near = others.filter((x) => x.segment.some((s) => p.segment.includes(s)));
  const list = [...near, ...others.filter((x) => !near.includes(x))].slice(0, 3);
  return (
    <section className="no-print border-t border-line" aria-labelledby="more">
      <div className="wrap section">
        <div className="mb-[clamp(1.75rem,3vw,3rem)] flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="t-h2" id="more">
            Other products
          </h2>
          <Link href="/products/" className="link">
            View all products
          </Link>
        </div>
        <ul className="swipe grid gap-x-[clamp(16px,2vw,32px)] sm:grid-cols-3">
          {list.map((x) => (
            <li key={x.slug}>
              <Card product={x} late sizes="(min-width: 40rem) 30vw, 80vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
