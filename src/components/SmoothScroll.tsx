"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

let lenis: Lenis | null = null;

/** Hold the page still while a drawer or menu is open. */
export function lockScroll(on: boolean) {
  document.documentElement.style.overflow = on ? "hidden" : "";
  if (on) lenis?.stop();
  else lenis?.start();
}

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y);
  else window.scrollTo({ top: y });
}

export function SmoothScroll() {
  const pathname = usePathname();
  const viaHistory = useRef(false);

  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis = new Lenis({ autoRaf: true, lerp: 0.115, anchors: true, allowNestedScroll: true, stopInertiaOnNavigate: true });
    }
    const onPop = () => {
      viaHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // New page: start at the top. Back and forward keep the position the browser restores.
  useLayoutEffect(() => {
    if (!viaHistory.current && !location.hash) {
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      else window.scrollTo(0, 0);
    }
    viaHistory.current = false;
  }, [pathname]);

  return null;
}
