"use client";

import { ChevronUp } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "../cn.ts";
import { RollingNumber } from "../motion.tsx";
import { fill, useFormat, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Race bars ---------- a ranking that changes while you watch. When the numbers do, rows travel to their new
 * place and the one that climbs passes over the one it overtakes. For a list that stays as it is, use RankedBars. */
export function RaceBars({ data, label, style, slot: s = 1 }: { data: { name: string; value: number; icon?: ReactNode }[]; label: string; style?: NumberStyle; slot?: Slot }) {
  const f = useFormat(style);
  const order = [...data].sort((a, b) => b.value - a.value).map((d) => d.name);
  const key = order.join("\n");
  // The order before this one, to know who climbed.
  const [seen, setSeen] = useState({ key, order, before: order });
  if (seen.key !== key) setSeen({ key, order, before: seen.order });
  const max = Math.max(...data.map((d) => d.value)) || 1;
  return (
    <ul aria-label={label} className="relative" style={{ height: `calc(var(--spacing) * ${data.length * 9 - 1})` }}>
      {data.map((d) => {
        const place = order.indexOf(d.name);
        const up = seen.before.indexOf(d.name) > place;
        return (
          <li key={d.name} style={{ translate: `0 calc(var(--spacing) * ${place * 9})`, zIndex: up ? 2 : 1 }} className="absolute inset-x-0 top-0 flex h-8 items-center gap-2 type-control text-ink transition-[translate] duration-500 ease-move">
            <span className="w-4 shrink-0 text-center tabular-nums text-ink-3">{place + 1}</span>
            <span className="relative flex h-full min-w-0 flex-1 items-center gap-2 rounded-control bg-raised px-2">
              <span aria-hidden className="absolute inset-y-0 left-0 rounded-control transition-[width] duration-500 ease-move" style={{ width: `${(d.value / max) * 100}%`, background: `color-mix(in oklab, ${fill(s)} ${place ? 18 : 32}%, var(--color-raised))` }} />
              <span className="relative flex min-w-0 items-center gap-2">{d.icon}<span className="truncate">{d.name}</span></span>
              <ChevronUp aria-hidden className={cn("relative size-3.5 shrink-0 text-good-ink transition-opacity duration-300", up ? "opacity-100" : "opacity-0")} strokeWidth={2.5} />
              <RollingNumber value={f.full(d.value)} className="relative ml-auto" />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
