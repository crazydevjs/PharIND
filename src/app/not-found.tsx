import Link from "next/link";
import { Page } from "@/components/Page";
import { PRODUCTS } from "@/content/products";
import { productHref } from "@/lib/path";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Page>
      <section className="wrap pb-(--section) pt-[clamp(3rem,8vw,7rem)]">
        <h1 className="t-h1">We can’t find that page</h1>
        <p className="t-lead mt-6 max-w-[34rem] text-slate">The address may have changed. Go to the home page, or straight to one of our products.</p>
        <p className="btns mt-9">
          <Link href="/" className="btn">
            Go to the home page
          </Link>
          <Link href="/products/" className="btn btn-line">
            View all products
          </Link>
        </p>
        <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <li key={p.slug} className="border-t border-line">
              <Link href={productHref(p.slug)} className="card flex min-h-14 flex-wrap items-baseline justify-between gap-x-4 py-3.5">
                <span className="font-medium" translate="no">
                  <span className="card-name">{p.name}</span>
                </span>
                <span className="t-small text-slate">{p.need}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
