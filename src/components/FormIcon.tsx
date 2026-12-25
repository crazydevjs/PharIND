import type { FormId } from "@/content/site";

/** Dosage-form drawings in the two logo colours. Leaf parts first, navy lines on top. */
const ART: Record<FormId, { leaf: string; line: string }> = {
  tablets: {
    leaf: "M30 39a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
    line: "M18.5 25.8A9.5 9.5 0 1 1 26.9 13.4M30 39a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM23.5 35.5l13-13",
  },
  capsules: {
    leaf: "m24 15.5 8.5 8.5 5.3-5.3a6 6 0 0 0-8.5-8.5L24 15.5Z",
    line: "m10.2 29.3 19-19a6 6 0 0 1 8.5 8.5l-19 19a6 6 0 0 1-8.5-8.5ZM19.7 19.8l8.5 8.5M27 38.5h11",
  },
  liquid: {
    leaf: "M14 27h20v12a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V27Z",
    line: "M19 12v5.5c0 2-5 3-5 7V39a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V24.5c0-4-5-5-5-7V12M17 6h14v6H17V6ZM14 27h20",
  },
  drysyrup: {
    leaf: "M10 35c3-3.5 6-1.5 9-3.5s6-1.5 9 .5V39a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3v-4Z",
    line: "M14 13v5c0 2-4 3-4 7v14a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V25c0-4-4-5-4-7v-5M12 7h14v6H12V7ZM15 28h.01M20 26h.01M23.5 28.5h.01M32 20c0-3 2-5 4-5s4 2 4 5-2 4.5-4 4.5-4-1.5-4-4.5ZM36 24.5V42",
  },
  injection: {
    leaf: "M13 30h13v8a4 4 0 0 1-4 4h-5a4 4 0 0 1-4-4v-8Z",
    line: "M16 14v3.5c0 1.5-3 2.5-3 5.5v15a4 4 0 0 0 4 4h5a4 4 0 0 0 4-4V23c0-3-3-4-3-5.5V14M14.5 7h10v7h-10V7ZM13 30h13M36 5v9M32.5 14h7v17a3.5 3.5 0 0 1-7 0V14ZM36 34.5V43M32.5 20h3M32.5 25h3",
  },
  lozenges: {
    leaf: "M24 34a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
    line: "M24 34a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM14.2 21.5 5 16v16l9.2-5.5M33.8 21.5 43 16v16l-9.2-5.5M20 24c1.5-3 6.5-3 8 0",
  },
  nasal: {
    leaf: "M14 31h20v8a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3v-8Z",
    line: "M22 6.5h4l1 11.5h-6l1-11.5ZM17 24v-3a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M14 27a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V27ZM14 31h20M32 9l4-2M32.5 13h4.5M16 9l-4-2M15.5 13H11",
  },
  cream: {
    leaf: "M16 22h16l1.6-10H14.4L16 22Z",
    line: "M13 6h22l-4.5 28h-13L13 6ZM13 6h22M16 22h16M18.5 34h11v7h-11v-7ZM21.5 12h5",
  },
  ointment: {
    leaf: "M9 24h30v13a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4V24Z",
    line: "M9 24v13a4 4 0 0 0 4 4h22a4 4 0 0 0 4-4V24M7 18h34v6H7v-6ZM14 18c0-5 6-4 7-7 .5-1.5 0-3 0-3 5 1 6 4 5 6 3-1 8 0 8 4M17 32h14",
  },
};

export function FormIcon({ form, className = "size-14" }: { form: FormId; className?: string }) {
  const a = ART[form];
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path d={a.leaf} fill="#8bc441" />
      <path d={a.line} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
