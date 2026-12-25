"use client";

/** The page prints as an A4 data sheet, or saves as a PDF from the same window. */
export function PrintButton({ className }: { className: string }) {
  return (
    <button type="button" className={className} onClick={() => window.print()}>
      <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5.5 7V2h9v5M5.5 15H3.4A1.4 1.4 0 0 1 2 13.6V8.4A1.4 1.4 0 0 1 3.4 7h13.2A1.4 1.4 0 0 1 18 8.4v5.2a1.4 1.4 0 0 1-1.4 1.4h-2.1M5.5 12h9v6h-9z" />
      </svg>
      Print data sheet
    </button>
  );
}
