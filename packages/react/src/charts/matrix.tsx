"use client";

import { useState, type KeyboardEvent } from "react";
import { cn } from "../cn.ts";
import { ScrollArea } from "../scroll-area.tsx";
import { Tip, fill, useFormat, type NumberStyle, type Slot } from "./core.tsx";

const shade = (s: Slot, share: number, floor: string) => `color-mix(in oklab, ${fill(s)} ${Math.round(share * 100)}%, ${floor})`;

/* ---------- Heatmap ---------- two categories crossed, such as day and hour. Darker means more. */
export function Heatmap({ rows, columns, values, style, unit, slot: s = 3, every = 1 }: { rows: string[]; columns: string[]; values: number[][]; style?: NumberStyle; unit: string; slot?: Slot; every?: number }) {
  const [at, setAt] = useState<[number, number] | null>(null);
  const f = useFormat(style);
  const max = Math.max(1, ...values.flat());
  const key = (e: KeyboardEvent) => {
    const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (!d) return;
    e.preventDefault();
    const within = (v: number, n: number) => Math.min(n - 1, Math.max(0, v));
    setAt((v) => (v ? [within(v[0] + d[0], rows.length), within(v[1] + d[1], columns.length)] : [0, 0]));
  };
  const tone = (v: number) => (v === 0 ? "var(--color-field)" : shade(s, 0.14 + 0.86 * (v / max), "var(--color-raised)"));
  return (
    <>
      <div tabIndex={0} role="group" aria-label={`${unit} by ${rows.length} rows and ${columns.length} columns. Use the arrow keys to read each cell.`} onKeyDown={key} onBlur={() => setAt(null)} onPointerLeave={() => setAt(null)} className="focus-ring grid gap-0.5 rounded-chip" style={{ gridTemplateColumns: `auto repeat(${columns.length}, minmax(0, 1fr))` }}>
        {rows.map((row, r) => (
          <div key={row} className="contents">
            <span aria-hidden className={cn("pr-2 type-axis leading-6!", at?.[0] === r ? "text-ink" : "text-ink-3")}>{row}</span>
            {columns.map((col, c) => {
              const on = at?.[0] === r && at[1] === c;
              return (
                <span key={col} onPointerEnter={() => setAt([r, c])} className="relative h-6">
                  <span className={cn("absolute inset-0 rounded-mark", on && "outline-2 outline-ink-strong")} style={{ background: tone(values[r][c]) }} />
                  {on && <Tip title={`${row}, ${col}`} rows={[{ name: unit, value: f.full(values[r][c]) }]} className={cn(r < 2 ? "top-full mt-1.5" : "bottom-full mb-1.5", c < columns.length / 2 ? "left-0" : "right-0")} />}
                </span>
              );
            })}
          </div>
        ))}
        <span />
        {columns.map((col, c) => <span key={col} aria-hidden className={cn("overflow-visible pt-1 type-axis whitespace-nowrap", at?.[1] === c ? "text-ink" : "text-ink-3")}>{c % every === 0 ? col : ""}</span>)}
      </div>
      <p className="mt-3 flex items-center justify-center gap-1.5 type-small text-ink-2">
        Fewer
        <span aria-hidden className="flex gap-0.5">{[0, 0.2, 0.45, 0.7, 1].map((v) => <span key={v} className="size-3 rounded-[3px]" style={{ background: tone(v * max) }} />)}</span>
        more {unit}
      </p>
    </>
  );
}

/* ---------- Cohorts ---------- of the people who started together, how many are still here? Values are 0 to 1. */
export function Cohorts({ rows, periods, slot: s = 1 }: { rows: { name: string; size: number; values: number[] }[]; periods: string[]; slot?: Slot }) {
  const first = (v: number) => Math.round(v * 100);
  return (
    // Every value is printed, so this is already its own table.
    <ScrollArea className="mb-auto">
      <table className="w-full min-w-120 border-separate border-spacing-0.5 type-small tabular-nums">
        <thead>
          <tr className="text-ink-3">
            <th scope="col" className="h-6 pr-3 text-left font-medium">Started</th>
            <th scope="col" className="pr-3 text-right font-medium">People</th>
            {periods.map((p) => <th key={p} scope="col" className="font-medium">{p}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <th scope="row" className="pr-3 text-left font-medium whitespace-nowrap text-ink">{r.name}</th>
              <td className="pr-3 text-right text-ink-3">{r.size.toLocaleString("en-US")}</td>
              {/* Colour stops at 62%, so dark text stays readable on every cell. */}
              {periods.map((p, i) => <td key={p} className="h-7 min-w-10 rounded-mark text-center text-ink-strong" style={r.values[i] === undefined ? undefined : { background: shade(s, 0.05 + 0.57 * r.values[i], "var(--color-raised)") }}>{r.values[i] === undefined ? "" : `${first(r.values[i])}%`}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollArea>
  );
}

/* ---------- Status strip ---------- one bar per day, good or not. Newest on the right. */
export type StripDay = { label: string; tone: "good" | "warn" | "bad" | "none"; note: string };
const STRIP = { good: "bg-good", warn: "bg-warn", bad: "bg-bad", none: "bg-tick" };

export function StatusStrip({ name, days, summary }: { name: string; days: StripDay[]; summary: string }) {
  const [at, setAt] = useState<number | null>(null);
  const n = days.length;
  const key = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    setAt((v) => Math.min(n - 1, Math.max(0, (v ?? (d > 0 ? -1 : n)) + d)));
  };
  return (
    <div>
      <div className="mb-2 flex justify-between gap-4 type-control">
        <span className="text-ink">{name}</span>
        <span className="tabular-nums text-ink-3">{summary}</span>
      </div>
      <div tabIndex={0} role="group" aria-label={`${name}: ${summary}. Use the arrow keys to read each day.`} onKeyDown={key} onBlur={() => setAt(null)} onPointerLeave={() => setAt(null)} className="focus-ring flex h-7 rounded-chip">
        {days.map((d, i) => (
          <span key={d.label} onPointerEnter={() => setAt(i)} className="relative flex-1 px-px">
            {/* A problem is also shorter, so it does not depend on telling the colours apart. */}
            <span className={cn("absolute inset-x-px bottom-0 rounded-[2px] transition-opacity", STRIP[d.tone], d.tone === "bad" ? "h-1/2" : d.tone === "warn" ? "h-3/4" : "h-full", at !== null && at !== i && "opacity-50")} />
            {at === i && <Tip title={d.label} rows={[{ name: "", value: d.note }]} className={cn("bottom-full mb-1.5", i < n / 2 ? "left-0" : "right-0")} />}
          </span>
        ))}
      </div>
    </div>
  );
}
