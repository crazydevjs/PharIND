"use client";

import { useEffect, useRef, useState } from "react";

export type TocItem = { id: string; label: string };

/** Links to the parts of the page, marking the one being read. A side list on wide screens, a sliding bar on phones. */
export function Toc({ items }: { items: TocItem[] }) {
  const [on, setOn] = useState(items[0].id);
  const bar = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const parts = items.map((i) => document.getElementById(i.id)!);
    const read = () => {
      const line = window.innerHeight * 0.36;
      const past = parts.filter((p) => p.getBoundingClientRect().top <= line);
      setOn((past.at(-1) ?? parts[0]).id);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [items]);

  // Keep the marked link in view when the bar is wider than the phone.
  useEffect(() => {
    const ul = bar.current;
    const a = ul?.querySelector<HTMLElement>(`[href="#${on}"]`);
    if (ul && a && ul.scrollWidth > ul.clientWidth) ul.scrollTo({ left: a.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
  }, [on]);

  return (
    <nav aria-label="On this page">
      <ul ref={bar} className="toc">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={on === i.id || undefined}>
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
