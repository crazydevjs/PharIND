"use client";

import { useState } from "react";
import { REGIONS } from "@/content/presence";
import { WorldMap } from "./WorldMap";

/** Map and country list talk to each other: point at either one and the route lights up. */
export function PresenceExplorer() {
  const [active, setActive] = useState<string>();
  return (
    <div className="wrap pb-(--section)">
      <WorldMap active={active} onPick={setActive} className="-mt-2" />
      <div className="mt-[clamp(1.5rem,3vw,3rem)] grid gap-x-12 gap-y-10 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-[minmax(0,2.6fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,0.9fr)]">
        {REGIONS.map((r) => (
          <div key={r.name} className={r.countries.length > 6 ? "sm:col-span-3 lg:col-span-1" : ""}>
            <h2 className="font-medium text-leaf-deep">{r.name}</h2>
            <ul className={`mt-2 ${r.countries.length > 6 ? "columns-2 gap-x-10 sm:columns-3" : ""}`}>
              {r.countries.map((c) => (
                <li key={c.iso} className="break-inside-avoid">
                  <button
                    type="button"
                    className="country-name"
                    aria-pressed={active === c.iso}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(c.iso)}
                    onPointerLeave={(e) => e.pointerType === "mouse" && setActive(undefined)}
                    onFocus={() => setActive(c.iso)}
                    onBlur={() => setActive(undefined)}
                    onClick={() => setActive(c.iso)}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
