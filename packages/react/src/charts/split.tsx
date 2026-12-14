"use client";

import { useState } from "react";
import { cn } from "../cn.ts";
import { GROW, Tip, fill, useFormat, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Split columns ---------- a total cut into parts, and how much of each is used.
 * Width is the part's share of the total, height is how far it is used. Hatching is what is left. */
export function SplitColumns({ parts, style, height = 150, usedLabel = "Used", leftLabel = "Left", slot = 1 }: { parts: { name: string; value: number; used: number }[]; style?: NumberStyle; height?: number; usedLabel?: string; leftLabel?: string; slot?: Slot }) {
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  return (
    <div className="flex gap-1 pt-4">
      {parts.map((p, i) => {
        const share = Math.round((p.value / total) * 100);
        const used = p.value > 0 ? p.used / p.value : 0;
        const pct = Math.round(used * 100);
        const over = p.used > p.value;
        return (
          <div
            key={p.name}
            tabIndex={0}
            role="img"
            aria-label={`${p.name}: ${f.full(p.value)}, ${share}% of the total. ${usedLabel} ${f.full(p.used)}, ${pct}%`}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            className={cn("focus-ring relative min-w-12 rounded-chip", GROW, active !== null && active !== i && "opacity-45")}
            style={{ flex: `${p.value} 0 0` }}
          >
            {/* In a narrow column the second value wraps, and is cut off whole instead of in half. */}
            <p className="flex h-4 flex-wrap gap-x-1.5 overflow-hidden type-control tabular-nums text-ink">{share}%<span className="text-ink-3">{f.short(p.value)}</span></p>
            <span aria-hidden className="my-1.5 block h-3 border-l border-line-strong" />
            <div className="relative overflow-hidden rounded-chip bg-hatch" style={{ height }}>
              <span className={cn("absolute inset-x-0 bottom-0 rounded-chip", GROW)} style={{ height: `${Math.min(1, used) * 100}%`, background: fill(slot) }} />
            </div>
            <p className="mt-2 truncate type-small text-ink">{p.name}</p>
            <p className={cn("mt-0.5 truncate type-small tabular-nums", over ? "text-bad-ink" : "text-ink-3")}>{over ? `${pct - 100}% over` : `${pct}% ${usedLabel.toLowerCase()}`}</p>
            {active === i && <Tip title={p.name} className={cn("top-11", i < parts.length / 2 ? "left-2" : "right-2")} rows={[{ name: usedLabel.toLowerCase(), value: f.full(p.used), slot }, { name: over ? "over" : leftLabel.toLowerCase(), value: f.full(Math.abs(p.value - p.used)) }]} />}
          </div>
        );
      })}
    </div>
  );
}
