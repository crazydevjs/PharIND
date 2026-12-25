import { SITE } from "@/content/site";

/** Both addresses, with a link that opens them on a map. */
export function Offices({ className = "" }: { className?: string }) {
  return (
    <div className={`grid gap-x-10 gap-y-8 sm:grid-cols-2 ${className}`}>
      {[SITE.corporateOffice, SITE.registeredOffice].map((o) => (
        <address key={o.title}>
          <h3 className="font-medium">{o.title}</h3>
          <p className="mt-1.5">
            {o.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
          <a className="link mt-2 inline-block py-2 no-print" href={o.map} target="_blank" rel="noreferrer">
            See on map
          </a>
        </address>
      ))}
    </div>
  );
}

export function Contact({ className = "" }: { className?: string }) {
  return (
    <p className={`flex flex-wrap gap-x-8 gap-y-1 ${className}`}>
      <a className="link py-2" href={`mailto:${SITE.email}`}>
        {SITE.email}
      </a>
      <a className="link whitespace-nowrap py-2" href={SITE.phoneHref}>
        {SITE.phone}
      </a>
    </p>
  );
}
