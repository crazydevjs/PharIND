"use client";

import { useEffect, useRef, useState } from "react";
import { HeroPicture, PHONE } from "./HeroPicture";

/**
 * The studio picture. The leaf shadows move, as they would through a window. A small film holds only the shadows and is laid over the
 * sharp picture, so the packs never lose detail. It starts after the page is ready, waits off screen, can be paused,
 * and is skipped for people who ask for less motion or less data.
 */
export function Daylight() {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [film, setFilm] = useState<string>();
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setFilm(matchMedia(PHONE).matches ? "tall" : "wide"), 900);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!film || !v) return;
    let seen = true;
    const run = () => (seen && !paused && !document.hidden ? v.play().catch(() => {}) : v.pause());
    // Show the film only when the clean picture under it is ready too, or the light would jump.
    const ready = async () => {
      const img = box.current?.querySelector("img");
      await img?.decode().catch(() => {});
      await v.play().catch(() => {});
      if (!v.paused) setOn(true);
    };
    if (v.readyState >= 3) ready();
    else v.addEventListener("canplay", ready, { once: true });
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      run();
    });
    io.observe(v);
    document.addEventListener("visibilitychange", run);
    if (on) run();
    return () => {
      io.disconnect();
      v.removeEventListener("canplay", ready);
      document.removeEventListener("visibilitychange", run);
    };
  }, [film, paused, on]);

  return (
    <>
      <div className="hero-scene">
        <HeroPicture />
        {film && (
          <div ref={box} className="hero-live" data-on={on || undefined} aria-hidden>
            <HeroPicture clean />
            <video ref={video} key={film} muted loop playsInline preload="auto" tabIndex={-1} disablePictureInPicture>
              <source src={`/studio/light-${film}.mp4`} type="video/mp4" />
            </video>
          </div>
        )}
      </div>
      {on && (
        <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play the background motion" : "Pause the background motion"} className="hero-pause grid size-11 place-items-center rounded-full text-navy/70 transition-colors hover:bg-white/60 hover:text-navy">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
            {paused ? <path d="M2.5 1v12l10-6z" /> : <path d="M2 1h3.4v12H2zM8.6 1H12v12H8.6z" />}
          </svg>
        </button>
      )}
    </>
  );
}
