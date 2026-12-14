"use client";

import { useState, type KeyboardEvent } from "react";
import { cn } from "../cn.ts";
import { Tip, fill, useFormat, useWidth, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Year grid ---------- every day as one square, a week per column. Shows habits and gaps, not values. `values`
 * end on the day `end` ("2026-12-14"). When a year does not fit, it shows the latest weeks that do. */
const PITCH = 14;
const GAP = 3;
const DAY = 86400000;

export function YearGrid({ values, end, unit, style, slot: s = 5 }: { values: number[]; end: string; unit: string; style?: NumberStyle; slot?: Slot }) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [at, setAt] = useState<number | null>(null); // days before the end
  const f = useFormat(style);
  const last = Date.parse(end);
  const weekday = (new Date(last).getUTCDay() + 6) % 7; // Monday is 0
  const all = Math.ceil((values.length + 6 - weekday) / 7);
  const weeks = Math.max(1, Math.min(all, Math.floor((width + GAP) / PITCH)));
  const pitch = Math.min(PITCH * 1.5, (width + GAP) / weeks);
  const size = pitch - GAP;
  const max = Math.max(1, ...values);
  const day = (ago: number, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(last - ago * DAY);
  const tone = (v: number) => (v ? `color-mix(in oklab, ${fill(s)} ${[28, 50, 75, 100][Math.min(3, Math.floor((v / max) * 4))]}%, var(--color-raised))` : "var(--color-field)");
  const place = (ago: number) => {
    const n = weeks * 7 - 1 - (6 - weekday) - ago; // counted from the top left
    return { x: Math.floor(n / 7) * pitch, y: (n % 7) * pitch, n };
  };
  const shown = Array.from({ length: Math.min(values.length, weeks * 7 - (6 - weekday)) }, (_, ago) => ago);
  const key = (e: KeyboardEvent) => {
    const by = { ArrowLeft: 7, ArrowRight: -7, ArrowUp: 1, ArrowDown: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    setAt((v) => (v === null ? 0 : v + by < 0 || v + by >= shown.length ? v : v + by));
  };
  const spot = at === null ? null : place(at);
  return (
    <div className="pt-3">
      <div ref={ref} tabIndex={0} role="group" aria-label={`${unit} per day. Use the arrow keys to read each day.`} onKeyDown={key} onBlur={() => setAt(null)} onPointerLeave={() => setAt(null)} className="focus-ring relative rounded-chip" style={{ height: (width ? pitch : PITCH) * 7 - GAP + 20 }}>
        {width > 0 && (
          <svg width={width} height={pitch * 7 + 20} aria-hidden className="absolute inset-0 block overflow-visible">
            {shown.map((ago) => {
              const p = place(ago);
              return (
                <g key={ago}>
                  <rect x={p.x} y={p.y} width={size} height={size} rx={3} fill={tone(values[values.length - 1 - ago])} stroke={at === ago ? "var(--color-ink-strong)" : "none"} strokeWidth={1.5} />
                  {/* Covers the space around it too, so the pointer never falls between two days. */}
                  <rect x={p.x - GAP / 2} y={p.y - GAP / 2} width={pitch} height={pitch} fill="transparent" onPointerEnter={() => setAt(ago)} />
                </g>
              );
            })}
            {/* The month stands under the week its first day is in. */}
            {shown.filter((ago) => new Date(last - ago * DAY).getUTCDate() === 1 && place(ago).x < width - 24).map((ago) => <text key={ago} x={place(ago).x} y={pitch * 7 + 11} className="type-axis" fill="var(--color-ink-3)">{day(ago, { month: "short" })}</text>)}
          </svg>
        )}
        {spot && at !== null && <Tip title={day(at, { weekday: "short", day: "numeric", month: "short" })} rows={[{ name: unit, value: f.full(values[values.length - 1 - at]) }]} className={cn(spot.x > width / 2 && "-translate-x-full", spot.y > pitch * 3 && "-translate-y-full")} style={{ left: spot.x > width / 2 ? spot.x - 6 : spot.x + pitch + 3, top: spot.y > pitch * 3 ? spot.y + pitch : spot.y }} />}
      </div>
      <p className="mt-3 flex items-center justify-end gap-1.5 type-small text-ink-2">
        Fewer
        <span aria-hidden className="flex gap-0.5">{[0, 0.1, 0.3, 0.6, 1].map((v) => <span key={v} className="size-2.5 rounded-[3px]" style={{ background: tone(v * max) }} />)}</span>
        more {unit}
      </p>
    </div>
  );
}
