"use client";

import { useEffect, useState } from "react";
import type { PhotoId } from "@/content/photos";
import { Photo } from "../Photo";

const LINES: { text: string; photo: PhotoId; alt: string; focus: string }[] = [
  { text: "Committed to providing the best health care facility", photo: "toux2", alt: "A nurse checks a young girl’s throat while her mother holds her", focus: "76% 50%" },
  { text: "Ensuring better health through better products", photo: "dosage", alt: "A father gives his son a spoonful of syrup", focus: "72% 50%" },
  { text: "Aiming to help you lead a happy life", photo: "family", alt: "Parents walk along a beach holding their small child’s hands", focus: "42% 50%" },
  { text: "Introducing first-to-market products at affordable costs", photo: "dose", alt: "Capsules in a clear measuring cup", focus: "78% 50%" },
];

/** Their four commitments. Pointing at one, or tapping it, gives it more room. */
export function Panels() {
  const [on, setOn] = useState(0);
  const [slides, setSlides] = useState(false);

  // On phones the row slides sideways, so the arrow keys have to be able to reach it.
  useEffect(() => {
    const narrow = matchMedia("(max-width: 39.99rem)");
    const f = () => setSlides(narrow.matches);
    f();
    narrow.addEventListener("change", f);
    return () => narrow.removeEventListener("change", f);
  }, []);

  return (
    <ul className="panels swipe" tabIndex={slides ? 0 : undefined} aria-labelledby={slides ? "stand" : undefined}>
      {LINES.map((l, i) => (
        <li key={l.photo} data-on={i === on || undefined} onPointerEnter={() => setOn(i)} onClick={() => setOn(i)}>
          <Photo id={l.photo} alt={l.alt} focus={l.focus} sizes="(min-width: 56rem) 52vw, 100vw" />
          <p className="t-h3">
            <span>{l.text}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
