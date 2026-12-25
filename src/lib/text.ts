const NB = "\u00a0";

/** Keeps amounts in one piece when a line wraps: "25 mg", "per kg", "3 times". A dose must never break in the middle. */
export function amounts(text: string) {
  return text
    .replace(/(\d) (mg|ml|kg|gm|g|h|times|tablets?|lozenges?|drops)\b/g, `$1${NB}$2`)
    .replace(/\bper (kg|day)\b/g, `per${NB}$1`);
}
