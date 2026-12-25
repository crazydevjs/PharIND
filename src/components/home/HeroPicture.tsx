/** The studio picture at the top of the home page, in two crops. */
const WIDE = "/studio/hero-wide";
const TALL = "/studio/hero-tall";
/** Phones held upright get their own picture, with fewer and larger packs. Same rule as .hero in globals.css. */
export const PHONE = "(max-width: 37.49rem) and (max-aspect-ratio: 11/10)";
const SIZES = "(max-aspect-ratio: 11/10) 155vw, 100vw";

/** `clean` is the same picture without the leaf shadows, for the moving light to fall on. */
export function HeroPicture({ clean }: { clean?: boolean }) {
  const v = clean ? "-clean" : "";
  return (
    <picture>
      <source media={PHONE} srcSet={`${TALL}${v}-540.webp 540w, ${TALL}${v}-1080.webp 1080w`} sizes="100vw" width={1080} height={1600} />
      <img
        src={`${WIDE}${v}-1600.webp`}
        srcSet={`${WIDE}${v}-1000.webp 1000w, ${WIDE}${v}-1600.webp 1600w, ${WIDE}${v}.webp 2560w`}
        sizes={SIZES}
        width={2560}
        height={1120}
        alt={clean ? "" : "PharInd packs standing together: Pharsunate, Coolex, Coldex, Xylomex, Toux Relief, Alozol-400, Vericlav, Pharlumi and Paradik"}
        fetchPriority={clean ? undefined : "high"}
        loading="eager"
        decoding={clean ? "async" : undefined}
      />
    </picture>
  );
}
