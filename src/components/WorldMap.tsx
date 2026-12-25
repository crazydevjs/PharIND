"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { COUNTRY, LAND, MAP, POINT } from "@/content/map";
import { REGIONS } from "@/content/presence";

const { width: W, height: H, cell: C } = MAP;
const DOT = 3.9;
const f = (n: number) => +n.toFixed(1);

/** A run of dots is one dashed line with round ends, so the whole world is a few kilobytes. */
const run = (col: number, row: number, len: number) => `M${f(col * C + C / 2)} ${f(row * C + C / 2)}h${len > 1 ? f((len - 1) * C) : 0.01}`;

const landPath = LAND.map((r, y) => {
  let d = "";
  for (let i = 0; i < r.length; i += 2) d += run(r[i], y, r[i + 1]);
  return d;
}).join("");

const [MX, MY] = POINT.IN;
const COUNTRIES = REGIONS.flatMap((r) => r.countries.map((c) => ({ iso: c.iso as string, name: c.name as string })));

function countryPath(iso: string) {
  const cells = COUNTRY[iso];
  let d = "";
  for (let i = 0; i < cells.length; i += 2) d += run(cells[i], cells[i + 1], 1);
  return d;
}

/** Routes leave Mumbai and arc upwards. */
function route(iso: string) {
  const [x, y] = POINT[iso];
  const dx = x - MX;
  const dy = y - MY;
  const len = Math.hypot(dx, dy);
  const lift = Math.min(150, len * 0.3);
  const s = dx < 0 ? 1 : -1;
  return { d: `M${MX} ${MY}Q${f(MX + dx / 2 + (s * dy * lift) / len)} ${f(MY + dy / 2 + (s * dx * lift) / len)} ${x} ${y}`, len, x, y };
}

// The map ends just above the Antarctic and leaves out empty sea at the sides.
const VIEW = { x: 150, y: 24, w: 1010, h: 560 };
export function WorldMap({ active, onPick, className = "" }: { active?: string; onPick?: (iso: string | undefined) => void; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setDrawn(true);
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  const items = useMemo(() => COUNTRIES.map((c) => ({ ...c, cells: countryPath(c.iso), r: route(c.iso) })), []);
  const dots = { fill: "none", strokeWidth: DOT, strokeLinecap: "round" as const, strokeDasharray: `0 ${C}` };

  return (
    <div ref={box} className={`map relative overflow-hidden ${className}`} data-drawn={drawn || undefined} data-focus={active || undefined} role="img" aria-label={`World map with routes from Mumbai to ${COUNTRIES.filter((c) => c.iso !== "IN").map((c) => c.name).join(", ")}`}>
      <svg viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} className="h-auto" aria-hidden>
        <path className="land" d={landPath} {...dots} />
        {items.map((c) => (
          <path
            key={c.iso}
            className="country"
            data-on={active === c.iso || undefined}
            d={c.cells}
            {...dots}
            strokeWidth={DOT + 0.9}
            style={{ "--d": `${(c.r.len / 760).toFixed(2)}s` } as CSSProperties}
            onPointerEnter={onPick && (() => onPick(c.iso))}
            onPointerLeave={onPick && (() => onPick(undefined))}
          />
        ))}
        <g pointerEvents="none">
          {items.map(
            (c) =>
              c.iso !== "IN" && (
                <g key={c.iso} style={{ "--d": `${(c.r.len / 760).toFixed(2)}s` } as CSSProperties}>
                  <path className="route" d={c.r.d} pathLength={1} data-on={active === c.iso || undefined} />
                  <circle className="stop" data-on={active === c.iso || undefined} cx={c.r.x} cy={c.r.y} r="2.8" fill="#00203f" />
                </g>
              ),
          )}
          <circle cx={MX} cy={MY} r="11" fill="#00203f" fillOpacity="0.16" />
          <circle cx={MX} cy={MY} r="5.5" fill="#00203f" />
          <text className="map-city" x={MX + 17} y={MY} dominantBaseline="central" fill="#00203f" strokeLinejoin="round" paintOrder="stroke">
            Mumbai
          </text>
        </g>
      </svg>
    </div>
  );
}
