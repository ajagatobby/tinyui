"use client";

import { useState } from "react";
import { cn } from "../cn.ts";
import { GROW, Legend, Plot, Tip, fill, slot, ticks, useFormat, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Stacked columns ---------- rounded blocks, 2px apart, the total on a cap */
export function StackedColumns({ series, data, style, height, capStyle }: { series: { name: string; slot?: Slot }[]; data: { label: string; values: number[] }[]; style?: NumberStyle; capStyle?: "always" | "hover"; height?: number }) {
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const totals = data.map((d) => d.values.reduce((a, b) => a + b, 0));
  const steps = ticks(Math.max(...totals) * 1.08);
  const top = steps[steps.length - 1];
  const caps = (capStyle ?? (data.length <= 8 ? "always" : "hover")) === "always";
  return (
    <>
      <Plot steps={steps} format={f.short} labels={data.map((d) => d.label)} active={active} height={height}>
        {data.map((d, i) => (
          <div key={d.label} tabIndex={0} role="img" aria-label={`${d.label}: ${f.full(totals[i])}. ${series.map((s, j) => `${s.name} ${f.full(d.values[j])}`).join(", ")}`} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className="focus-ring relative flex h-full min-w-0 flex-1 justify-center rounded-chip px-1.5">
            <div className={cn("relative flex w-full max-w-9 flex-col-reverse gap-0.5 self-end", GROW, active !== null && active !== i && "opacity-45")} style={{ height: `${(totals[i] / top) * 100}%` }}>
              {d.values.map((v, j) => v > 0 && <span key={series[j].name} className={cn("min-h-0.5 rounded-mark", GROW)} style={{ flex: `${v} 0 0`, background: fill(series[j].slot ?? slot(j)) }} />)}
              {caps && <span className="absolute bottom-full left-1/2 mb-1 -translate-x-1/2 rounded-mark bg-field px-1.5 py-0.5 type-axis whitespace-nowrap text-ink-2">{f.short(totals[i])}</span>}
            </div>
            {active === i && <Tip title={d.label} rows={[...series.map((s, j) => ({ name: s.name, value: f.full(d.values[j]), slot: s.slot ?? slot(j) })), ...(series.length > 1 ? [{ name: "total", value: f.full(totals[i]) }] : [])]} className={cn("top-0", i < data.length / 2 ? "left-full" : "right-full")} />}
          </div>
        ))}
      </Plot>
      {series.length > 1 && <Legend className="mt-4 justify-center" items={series.map((s, j) => ({ name: s.name, slot: s.slot ?? slot(j) }))} />}
    </>
  );
}

/* ---------- Spread columns ----------
 * How single values (order sizes, payout times) spread out in each period. Each pill is one value band, darker
 * where more of them fall; the capsule marks the middle half. `bands` run from 0 up, each `bandSize` wide. */
function quantile(bands: number[], q: number) {
  const total = bands.reduce((a, b) => a + b, 0);
  let seen = 0;
  for (let i = 0; i < bands.length; i++) {
    seen += bands[i];
    if (seen >= total * q) return i;
  }
  return bands.length - 1;
}

export function SpreadColumns({ data, bandSize, unit, style, height, slot: base = 3, activeSlot = 5 }: { data: { label: string; bands: number[] }[]; bandSize: number; unit: string; style?: NumberStyle; height?: number; slot?: Slot; activeSlot?: Slot }) {
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const count = Math.max(...data.map((d) => d.bands.length));
  const steps = ticks(count * bandSize);
  const top = steps[steps.length - 1];
  const most = Math.max(...data.flatMap((d) => d.bands));
  const at = (band: number) => `${((band * bandSize) / top) * 100}%`;
  return (
    <>
      <Plot steps={steps} format={f.short} labels={data.map((d) => d.label)} active={active} height={height}>
        {data.map((d, i) => {
          const [lo, mid, hi] = [0.25, 0.5, 0.75].map((q) => quantile(d.bands, q));
          const color = fill(active === i ? activeSlot : base);
          const range = `${f.full(lo * bandSize)} to ${f.full((hi + 1) * bandSize)}`;
          const middle = f.full((mid + 0.5) * bandSize);
          return (
            <div key={d.label} tabIndex={0} role="img" aria-label={`${d.label}: typical ${middle}, middle half ${range}`} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className="focus-ring relative flex h-full min-w-0 flex-1 justify-center rounded-chip">
              {active === i && <span aria-hidden className="absolute inset-0 opacity-10" style={{ background: color }} />}
              <div className="relative h-full w-5">
                <span aria-hidden className="absolute inset-x-0 rounded-mark opacity-35" style={{ background: color, bottom: at(lo), height: at(hi - lo + 1) }} />
                {d.bands.map((n, b) => n > 0 && <span key={b} aria-hidden className="absolute inset-x-0 rounded-[3px] transition-[background-color] duration-150" style={{ bottom: `calc(${at(b)} + 1px)`, height: `calc(${at(1)} - 3px)`, maxHeight: 9, background: color, opacity: 0.14 + 0.86 * (n / most) }} />)}
              </div>
              {active === i && <Tip title={d.label} rows={[{ name: "typical", value: middle }, { name: "middle half", value: range }, { name: unit, value: new Intl.NumberFormat("en-US").format(d.bands.reduce((a, b) => a + b, 0)) }]} className={cn("top-0", i < data.length / 2 ? "left-full" : "right-full")} />}
            </div>
          );
        })}
      </Plot>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 type-small text-ink-2">
        <span className="flex items-center gap-1.5">
          Fewer {unit}
          <span aria-hidden className="flex gap-0.5">{[0.2, 0.45, 0.7, 1].map((o) => <span key={o} className="h-1.5 w-3 rounded-[3px]" style={{ background: fill(base), opacity: o }} />)}</span>
          more
        </span>
        <span className="flex items-center gap-1.5">
          <span aria-hidden className="h-3 w-3 rounded-mark opacity-35" style={{ background: fill(base) }} />
          Middle half
        </span>
      </div>
    </>
  );
}

/* ---------- Range bars ---------- the low and high of each day, small enough to sit under a figure */
export function RangeBars({ data, style, height = 72, slot: s = 3 }: { data: { label: string; low: number; high: number }[]; style?: NumberStyle; height?: number; slot?: Slot }) {
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const min = Math.min(...data.map((d) => d.low));
  const max = Math.max(...data.map((d) => d.high));
  const at = (v: number) => ((v - min) / (max - min || 1)) * 100;
  return (
    <div className="flex" style={{ height }}>
      {data.map((d, i) => (
        <div key={d.label} tabIndex={0} role="img" aria-label={`${d.label}: ${f.full(d.low)} to ${f.full(d.high)}`} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className="focus-ring relative flex-1 rounded-chip">
          <span aria-hidden className={cn("absolute inset-y-0 left-1/2 border-l border-dotted", active === i ? "border-ink-4" : "border-line-strong")} />
          <span aria-hidden className={cn("absolute left-1/2 flex w-1.75 -translate-x-1/2 flex-col justify-between rounded-full", GROW, active !== null && active !== i && "opacity-45")} style={{ bottom: `calc(${at(d.low)}% * ${(height - 7) / height})`, height: `calc(${at(d.high) - at(d.low)}% * ${(height - 7) / height} + 7px)`, background: `color-mix(in oklab, ${fill(s)} 45%, var(--color-raised))` }}>
            <span className="size-1.75 rounded-full" style={{ background: fill(s) }} />
            <span className="size-1.75 rounded-full" style={{ background: fill(s) }} />
          </span>
          {active === i && <Tip title={d.label} rows={[{ name: "high", value: f.full(d.high) }, { name: "low", value: f.full(d.low) }]} className={cn("top-0", i < data.length / 2 ? "left-full" : "right-full")} />}
        </div>
      ))}
    </div>
  );
}
