"use client";

import { useState } from "react";
import { cn } from "../cn.ts";
import { GROW, fill, slot, useFormat, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Ranked bars ---------- a list where the bar sits behind the text. For many names; give `onSelect` to open one. */
export function RankedBars({ data, style, slot: s = 1, onSelect }: { data: { name: string; value: number; icon?: React.ReactNode; note?: string }[]; style?: NumberStyle; slot?: Slot; onSelect?: (name: string) => void }) {
  const f = useFormat(style);
  const max = Math.max(...data.map((d) => d.value));
  return (
    <ol className="mb-auto grid gap-1">
      {data.map((d) => {
        const row = (
          <>
            <span aria-hidden className={cn(GROW, "absolute inset-y-0 left-0 rounded-chip group-hover/bar:brightness-95 dark:group-hover/bar:brightness-125")} style={{ width: `max(4px, ${(d.value / max) * 100}%)`, background: `color-mix(in oklab, ${fill(s)} 20%, var(--color-raised))` }} />
            <span className="relative flex min-w-0 items-center gap-2">{d.icon}<span className="truncate">{d.name}</span></span>
            <span className="relative ml-auto flex shrink-0 gap-2 pl-3 tabular-nums">{d.note && <span className="text-ink-3">{d.note}</span>}{f.full(d.value)}</span>
          </>
        );
        const cls = "group/bar relative flex h-7 w-full items-center rounded-chip px-2 text-left type-control text-ink";
        return <li key={d.name}>{onSelect ? <button type="button" onClick={() => onSelect(d.name)} className={cn(cls, "focus-ring")}>{row}</button> : <div className={cls}>{row}</div>}</li>;
      })}
    </ol>
  );
}

/* ---------- Share bar ---------- parts of one whole in a single line, with every value written out below */
export function ShareBar({ parts, style }: { parts: { name: string; value: number; slot?: Slot }[]; style?: NumberStyle }) {
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const total = parts.reduce((a, p) => a + p.value, 0);
  const hover = (i: number) => ({ onPointerEnter: () => setActive(i), onPointerLeave: () => setActive(null) });
  return (
    <div className="mb-auto">
      <div aria-hidden className="flex h-7 gap-0.5">
        {parts.map((p, i) => <span key={p.name} {...hover(i)} className={cn("min-w-1 rounded-mark first:rounded-l-control last:rounded-r-control", GROW, active !== null && active !== i && "opacity-40")} style={{ flex: `${p.value} 0 0`, background: fill(p.slot ?? slot(i)) }} />)}
      </div>
      <dl className="mt-3 divide-y divide-line">
        {parts.map((p, i) => (
          <div key={p.name} {...hover(i)} className="flex h-8 items-center gap-2 type-control">
            <span aria-hidden className="size-2 rounded-full" style={{ background: fill(p.slot ?? slot(i)) }} />
            <dt className="text-ink-2">{p.name}</dt>
            <dd className="ml-auto flex gap-3 tabular-nums text-ink">{f.full(p.value)}<span className="w-9 text-right text-ink-3">{Math.round((p.value / total) * 100)}%</span></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
