"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { LANGUAGES } from "@/content/site";
import { currentLanguage, setLanguage, startTranslation } from "@/lib/translate";

const never = () => () => {};
export const useLanguage = () => useSyncExternalStore(never, currentLanguage, () => "en");

/** `short` shows two letters instead of the full name, for the narrow bar on phones. */
export function LanguageMenu({ short, className = "" }: { short?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useId();
  const now = useLanguage();

  useEffect(() => {
    if (now !== "en") startTranslation();
  }, [now]);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const current = LANGUAGES.find((l) => l.code === now) ?? LANGUAGES[0];

  return (
    <div ref={box} className={`relative ${className}`} translate="no">
      <button
        ref={button}
        type="button"
        className={`flex items-center gap-2 ${short ? "h-12 px-2 font-medium" : "h-(--util-h)"}`}
        aria-expanded={open}
        aria-controls={list}
        aria-label={`Language: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden className={short ? "max-[319px]:hidden" : ""}>
          <circle cx="10" cy="10" r="8.2" />
          <path d="M1.8 10h16.4M10 1.8c2.4 2.3 3.6 5 3.6 8.2s-1.2 5.9-3.6 8.2C7.6 15.9 6.4 13.2 6.4 10S7.6 4.1 10 1.8Z" />
        </svg>
        {short ? current.code.slice(0, 2).toUpperCase() : current.native}
        <svg width="10" height="7" viewBox="0 0 11 8" aria-hidden className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          <path d="m1.5 1.5 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div id={list} className="drop absolute right-0 top-full z-10 w-56 rounded-b-lg bg-white p-2 text-navy">
          {LANGUAGES.map((l) => (
            <LanguageButton key={l.code} {...l} active={l.code === now} className="flex min-h-11 w-full items-center justify-between rounded px-3 text-left hover:bg-mist" />
          ))}
        </div>
      )}
    </div>
  );
}

export function LanguageButton({ code, native, label, active, className }: { code: string; native: string; label: string; active: boolean; className: string }) {
  return (
    <button type="button" lang={code} className={className} aria-current={active || undefined} aria-label={label} onClick={() => !active && setLanguage(code)}>
      <span className={active ? "font-medium" : ""}>{native}</span>
      {active && (
        <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden>
          <path d="m1.5 6 4.3 4.3L14.5 1.7" fill="none" stroke="#44700d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
