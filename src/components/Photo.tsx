import { PHOTOS, type PhotoId } from "@/content/photos";

export function Photo({ id, alt, sizes, className, first, focus }: { id: PhotoId; alt: string; sizes: string; className?: string; first?: boolean; focus?: string }) {
  const [w, h] = PHOTOS[id];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/photos/${id}.webp`}
      srcSet={`/photos/${id}-s.webp ${Math.min(840, w)}w, /photos/${id}.webp ${w}w`}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      decoding="async"
      className={className}
      style={focus ? { objectPosition: focus } : undefined}
    />
  );
}
