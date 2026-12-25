"use client";

import { useLayoutEffect } from "react";

let timer = 0;

/** Marks a change of page, so its transition differs from, say, a filter rearranging cards. */
export function Turning() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.turning = "";
    clearTimeout(timer);
    timer = window.setTimeout(() => delete root.dataset.turning, 1200);
  }, []);
  return null;
}
