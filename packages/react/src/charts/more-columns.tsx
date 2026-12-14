"use client";

import { useState } from "react";
import { cn } from "../cn.ts";
import { GROW, Col, Legend, Plot, fill, slot, ticks, ticksBetween, useFormat, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Grouped columns ---------- two or three series side by side, to compare them within each group */
export function GroupedColumns({ series, data, style, height }: { series: { name: string; slot?: Slot }[]; data: { label: string; values: number[] }[]; style?: NumberStyle; height?: number }) {
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const steps = ticks(Math.max(...data.flatMap((d) => d.values)));
  const top = steps[steps.length - 1];
  return (
    <>
      <Plot steps={steps} format={f.short} labels={data.map((d) => d.label)} active={active} height={height}>
        {data.map((d, i) => (
          <Col key={d.label} i={i} n={data.length} active={active} setActive={setActive} label={`${d.label}: ${series.map((s, j) => `${s.name} ${f.full(d.values[j])}`).join(", ")}`} tip={{ title: d.label, rows: series.map((s, j) => ({ name: s.name, value: f.full(d.values[j]), slot: s.slot ?? slot(j) })) }}>
            <div className="flex h-full w-full items-end justify-center gap-0.5">
              {d.values.map((v, j) => <span key={j} className={cn("w-full max-w-4 rounded-t-mark", GROW)} style={{ height: `${(v / top) * 100}%`, background: fill(series[j].slot ?? slot(j)) }} />)}
            </div>
          </Col>
        ))}
      </Plot>
      <Legend className="mt-4 justify-center" items={series.map((s, j) => ({ name: s.name, slot: s.slot ?? slot(j) }))} />
    </>
  );
}

/* ---------- Gains and losses ---------- what came in above the line, what left below it; the notch is the net */
export function GainLoss({ data, names, style, height, slots = [1, 6] }: { data: { label: string; gain: number; loss: number }[]; names: [string, string]; style?: NumberStyle; height?: number; slots?: [Slot, Slot] }) {
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const steps = ticksBetween(-Math.max(...data.map((d) => d.loss)), Math.max(...data.map((d) => d.gain)));
  const base = steps[0];
  const span = steps[steps.length - 1] - base;
  const at = (v: number) => `${((v - base) / span) * 100}%`;
  return (
    <>
      <Plot steps={steps} format={f.short} labels={data.map((d) => d.label)} active={active} height={height}>
        {data.map((d, i) => (
          <Col key={d.label} i={i} n={data.length} active={active} setActive={setActive} label={`${d.label}: ${f.full(d.gain)} ${names[0]}, ${f.full(d.loss)} ${names[1]}, net ${f.full(d.gain - d.loss)}`} tip={{ title: d.label, rows: [{ name: names[0], value: f.full(d.gain), slot: slots[0] }, { name: names[1], value: f.full(-d.loss), slot: slots[1] }, { name: "net", value: f.full(d.gain - d.loss) }] }}>
            <div className="relative h-full w-full max-w-6">
              <span className={cn("absolute inset-x-0 rounded-t-mark", GROW)} style={{ bottom: `calc(${at(0)} + 1px)`, height: `${(d.gain / span) * 100}%`, background: fill(slots[0]) }} />
              <span className={cn("absolute inset-x-0 rounded-b-mark", GROW)} style={{ top: `calc(100% - ${at(0)} + 1px)`, height: `${(d.loss / span) * 100}%`, background: fill(slots[1]) }} />
              <span className={cn("absolute -inset-x-1 h-0.75 translate-y-1/2 rounded-full bg-ink-strong ring-2 ring-raised", GROW)} style={{ bottom: at(d.gain - d.loss) }} />
            </div>
          </Col>
        ))}
      </Plot>
      <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1.5">
        <Legend items={names.map((name, j) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), slot: slots[j] }))} />
        <span className="flex items-center gap-1.5 type-small text-ink-2"><span aria-hidden className="h-0.75 w-3 rounded-full bg-ink-strong" />Net</span>
      </div>
    </>
  );
}

/* ---------- Waterfall ---------- how one total becomes another. `total` rows stand on the axis, the rest are changes. */
export function Waterfall({ steps: rows, style, height, slots = [1, 5, 6] }: { steps: { name: string; value: number; total?: boolean }[]; style?: NumberStyle; height?: number; slots?: [Slot, Slot, Slot] }) {
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const bars = rows.map((r, i) => {
    const before = rows.slice(0, i).reduce((sum, x) => (x.total ? x.value : sum + x.value), 0);
    const end = r.total ? r.value : before + r.value;
    return { ...r, lo: r.total ? 0 : Math.min(before, end), hi: r.total ? r.value : Math.max(before, end), end };
  });
  const steps = ticksBetween(Math.min(0, ...bars.map((b) => b.lo)), Math.max(...bars.map((b) => b.hi)) * 1.06);
  const base = steps[0];
  const span = steps[steps.length - 1] - base;
  const at = (v: number) => `${((v - base) / span) * 100}%`;
  const color = (b: (typeof bars)[number]) => (b.total ? slots[0] : b.value >= 0 ? slots[1] : slots[2]);
  return (
    <>
      <Plot steps={steps} format={f.short} labels={rows.map((r) => r.name)} active={active} height={height}>
        {bars.map((b, i) => (
          <Col key={b.name} i={i} n={bars.length} active={active} setActive={setActive} className="px-0" label={`${b.name}: ${f.full(b.value)}${b.total ? "" : `, leaves ${f.full(b.end)}`}`} tip={{ title: b.name, rows: [{ name: b.total ? "" : "change", value: f.full(b.value), slot: color(b) }, ...(b.total ? [] : [{ name: "left", value: f.full(b.end) }])] }}>
            {i < bars.length - 1 && <span aria-hidden className="absolute left-1/2 w-full border-t border-dotted border-ink-4" style={{ bottom: at(b.end) }} />}
            <span className={cn("absolute w-[62%] max-w-12 rounded-mark", GROW)} style={{ bottom: at(b.lo), height: `max(2px, ${((b.hi - b.lo) / span) * 100}%)`, background: fill(color(b)) }} />
            <span className={cn("absolute mb-1 type-axis whitespace-nowrap tabular-nums text-ink-2", GROW)} style={{ bottom: at(b.hi) }}>{f.short(b.value)}</span>
          </Col>
        ))}
      </Plot>
      <Legend className="mt-4 justify-center" items={[{ name: "Total", slot: slots[0] }, { name: "Added", slot: slots[1] }, { name: "Taken off", slot: slots[2] }]} />
    </>
  );
}
