import Link from "next/link";
import type { ReactNode } from "react";

export type Crumb = { href: string; label: string };

/** Where this page sits in the site. Also given to search engines. */
export function Crumbs({ trail, here, className = "" }: { trail?: Crumb[]; here: string; className?: string }) {
  const all = [{ href: "/", label: "Home" }, ...(trail ?? [])];
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [...all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `https://pharind.in${c.href}` })), { "@type": "ListItem", position: all.length + 1, name: here }],
  };
  return (
    <nav aria-label="Breadcrumb" className={`t-small no-print ${className}`}>
      <ol className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        {all.map((c) => (
          <li key={c.href} className="flex items-baseline gap-2 opacity-80">
            <Link href={c.href} className="quiet-link">
              {c.label}
            </Link>
            <span aria-hidden>/</span>
          </li>
        ))}
        <li aria-current="page">{here}</li>
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    </nav>
  );
}

/** The top of every inner page: where you are, what it is, and one line that sums it up. */
export function PageHead({ title, lead, trail, children }: { title: string; lead?: ReactNode; trail?: Crumb[]; children?: ReactNode }) {
  return (
    <div className="wrap pb-[clamp(2rem,1.2rem+3vw,4rem)] pt-[clamp(1.25rem,0.9rem+1.4vw,2.25rem)]">
      <Crumbs trail={trail} here={title} />
      <div className="rise mt-[clamp(2rem,1rem+4vw,4.75rem)] grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
        <h1 className="t-h1 lg:col-span-7">{title}</h1>
        {lead && (
          <p className="t-lead text-slate lg:col-span-5 lg:pb-1.5" style={{ "--i": 1 } as React.CSSProperties}>
            {lead}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}
