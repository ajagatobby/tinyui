"use client";

import { useState } from "react";
import { cn } from "../cn.ts";
import { Legend, Tip, fill, onFill, slot, useFormat, useWidth, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Funnel ---------- each block is as wide as its stage and narrows to the next one */
export function Funnel({ stages, style }: { stages: { name: string; value: number; slot?: Slot }[]; style?: NumberStyle }) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const max = stages[0]?.value || 1;
  const row = 52;
  const r = 5; // corner radius, made with a round stroke in the fill colour
  const w = (v: number) => Math.max((v / max) * width, r * 2 + 2);
  return (
    <>
      <div ref={ref} className="relative" style={{ height: stages.length * row }}>
        {width > 0 && stages.map((s, i) => {
          const [a, b] = [w(s.value), w(stages[i + 1]?.value ?? s.value * 0.86)];
          const c = width / 2;
          const color = s.slot ?? slot(i);
          const label = f.short(s.value);
          const fits = (a + b) / 2 > label.length * 8 + 24;
          const share = `${Math.round((s.value / max) * 100)}%`;
          return (
            <div key={s.name} tabIndex={0} role="img" aria-label={`${s.name}: ${f.full(s.value)}, ${share} of ${stages[0].name}`} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className="focus-ring absolute inset-x-0 rounded-chip" style={{ top: i * row, height: row }}>
              <svg aria-hidden width={width} height={row} className={cn("transition-opacity", active !== null && active !== i && "opacity-45")}>
                <path d={`M${c - a / 2 + r} ${r} H${c + a / 2 - r} L${c + b / 2 - r} ${row - 2 - r} H${c - b / 2 + r} Z`} fill={fill(color)} stroke={fill(color)} strokeWidth={r * 2} strokeLinejoin="round" />
              </svg>
              <span className="absolute top-1/2 -translate-1/2 type-small tabular-nums" style={fits ? { left: "50%", color: onFill(color) } : { left: c + a / 2 + 8, translate: "0 -50%", color: "var(--color-ink)" }}>{label}</span>
              {active === i && <Tip title={s.name} rows={[{ name: "", value: f.full(s.value) }, { name: `of ${stages[0].name.toLowerCase()}`, value: share }, ...(i > 1 ? [{ name: `of ${stages[i - 1].name.toLowerCase()}`, value: `${Math.round((s.value / stages[i - 1].value) * 100)}%` }] : [])].slice(0, i ? 3 : 1)} className="top-full right-0" />}
            </div>
          );
        })}
      </div>
      <Legend className="mt-4 justify-center" items={stages.map((s, i) => ({ name: s.name, slot: s.slot ?? slot(i), value: i ? `${Math.round((s.value / max) * 100)}%` : undefined }))} />
    </>
  );
}

/* ---------- Donut ---------- parts of one whole, up to six. Values sit in the legend, so nothing needs hover. */
export function Donut({ parts, style, caption }: { parts: { name: string; value: number; slot?: Slot }[]; style?: NumberStyle; caption: string }) {
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const total = parts.reduce((a, p) => a + p.value, 0);
  const r = 3;
  const [outer, inner] = [98 - r, 60 + r];
  const pt = (radius: number, a: number) => `${(100 + radius * Math.sin(a)).toFixed(2)} ${(100 - radius * Math.cos(a)).toFixed(2)}`;
  const starts = parts.map((_, i) => (parts.slice(0, i).reduce((a, p) => a + p.value, 0) / total) * Math.PI * 2);
  const shown = active === null ? null : parts[active];
  return (
    <>
      <div className="relative mx-auto aspect-square w-full max-w-60">
        <svg viewBox="0 0 200 200" role="img" aria-label={`${caption}: ${f.full(total)}`} className="size-full overflow-visible">
          {parts.map((p, i) => {
            const size = (p.value / total) * Math.PI * 2;
            // The gap is the same width at both edges, so it is set in pixels, not degrees.
            const pad = (radius: number) => Math.min((1.25 + r) / radius, size / 2 - 0.001);
            const [a0, a1] = [starts[i], starts[i] + size];
            const large = size - 2 * pad(outer) > Math.PI ? 1 : 0;
            const largeIn = size - 2 * pad(inner) > Math.PI ? 1 : 0;
            const color = fill(p.slot ?? slot(i));
            return <path key={p.name} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} d={`M${pt(outer, a0 + pad(outer))} A${outer} ${outer} 0 ${large} 1 ${pt(outer, a1 - pad(outer))} L${pt(inner, a1 - pad(inner))} A${inner} ${inner} 0 ${largeIn} 0 ${pt(inner, a0 + pad(inner))} Z`} fill={color} stroke={color} strokeWidth={r * 2} strokeLinejoin="round" className={cn("transition-opacity", active !== null && active !== i && "opacity-40")} />;
          })}
        </svg>
        <div aria-hidden className="pointer-events-none absolute inset-0 grid place-content-center text-center">
          <span className="type-figure text-ink-strong">{f.short(shown?.value ?? total)}</span>
          <span className="type-small text-ink-3">{shown ? `${shown.name}, ${Math.round((shown.value / total) * 100)}%` : caption}</span>
        </div>
      </div>
      <Legend className="mt-5 justify-center" items={parts.map((p, i) => ({ name: p.name, slot: p.slot ?? slot(i), value: f.short(p.value) }))} />
    </>
  );
}

/* ---------- Pin bars ---------- a thin bar on a ticked track, its value pinned above the end */
export function PinBars({ data, style }: { data: { name: string; value: number; slot?: Slot }[]; style?: NumberStyle }) {
  const f = useFormat(style);
  const max = Math.max(...data.map((d) => d.value)) * 1.12;
  return (
    <ul className="grid flex-1 content-evenly gap-3">
      {data.map((d, i) => {
        const color = fill(d.slot ?? slot(i));
        const pct = (d.value / max) * 100;
        const left = pct > 45; // the value goes on whichever side has room
        return (
          <li key={d.name} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-end gap-3">
            <span className="-mb-1 truncate type-small text-ink-2">{d.name}</span>
            <div className="relative h-9">
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-2 opacity-70" style={{ background: "repeating-linear-gradient(90deg, var(--color-line-strong) 0 1px, transparent 1px 4px)" }} />
              <span aria-hidden className="absolute bottom-0 left-0 h-2 rounded-[2px]" style={{ width: `${pct}%`, background: color, boxShadow: "2px 0 0 var(--color-raised)" }} />
              <span aria-hidden className="absolute top-2 bottom-2 border-l border-dotted" style={{ left: `calc(${pct}% - 1px)`, borderColor: color }} />
              <span aria-hidden className="absolute top-1 size-1.75 rounded-full" style={{ left: `calc(${pct}% - 4px)`, background: color, boxShadow: `0 0 0 2px var(--color-raised), 0 0 0 3px color-mix(in oklab, ${color} 40%, transparent)` }} />
              <span className="absolute top-0 type-small tabular-nums text-ink" style={left ? { right: `calc(${100 - pct}% + 10px)` } : { left: `calc(${pct}% + 10px)` }}>{f.short(d.value)}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
