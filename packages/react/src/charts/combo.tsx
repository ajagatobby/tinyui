"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "../cn.ts";
import { MOVE } from "../motion.tsx";
import { Col, GROW, Legend, Plot, fill, ticks, useFormat, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Combo chart ---------- what happened as columns, what was planned or usual as a line over them. Both are in
 * the same unit and share one axis. Two units need two charts. */
export function ComboChart({ data, columns, line, style, height }: { data: { label: string; value: number; line: number }[]; columns: { name: string; slot?: Slot }; line: { name: string; slot?: Slot }; style?: NumberStyle; height?: number }) {
  const [active, setActive] = useState<number | null>(null);
  const still = useReducedMotion();
  const f = useFormat(style);
  const steps = ticks(Math.max(...data.flatMap((d) => [d.value, d.line])) * 1.05);
  const top = steps[steps.length - 1];
  const [a, b] = [columns.slot ?? 1, line.slot ?? 6];
  const path = data.map((d, i) => `${i ? "L" : "M"}${(((i + 0.5) / data.length) * 100).toFixed(3)} ${(100 - (d.line / top) * 100).toFixed(3)}`).join("");
  return (
    <>
      <Plot steps={steps} format={f.short} labels={data.map((d) => d.label)} active={active} height={height}>
        {data.map((d, i) => (
          <Col key={d.label} i={i} n={data.length} active={active} setActive={setActive} label={`${d.label}: ${columns.name} ${f.full(d.value)}, ${line.name} ${f.full(d.line)}`} tip={{ title: d.label, rows: [{ name: columns.name, value: f.full(d.value), slot: a }, { name: line.name, value: f.full(d.line), slot: b }] }}>
            <span className={cn("absolute bottom-0 w-full max-w-8 rounded-t-mark rounded-b-[2px]", GROW)} style={{ height: `${(d.value / top) * 100}%`, background: fill(a) }} />
          </Col>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none" strokeLinejoin="round" strokeLinecap="round">
          {/* A pale edge keeps it readable where it crosses a column. */}
          {[{ stroke: "var(--color-raised)", width: 5 }, { stroke: fill(b), width: 2 }].map((p) => <motion.path key={p.width} initial={false} animate={{ d: path }} transition={still ? { duration: 0 } : MOVE} stroke={p.stroke} strokeWidth={p.width} vectorEffect="non-scaling-stroke" />)}
        </svg>
        {data.map((d, i) => <span key={d.label} aria-hidden className={cn("pointer-events-none absolute size-2.5 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-raised", GROW, active !== null && active !== i && "opacity-0")} style={{ left: `${((i + 0.5) / data.length) * 100}%`, bottom: `${(d.line / top) * 100}%`, background: fill(b) }} />)}
      </Plot>
      <Legend className="mt-4 justify-center" items={[{ name: columns.name, slot: a }, { name: line.name, slot: b }]} />
    </>
  );
}

/* ---------- Track columns ---------- how full each one is. The track is all there is room for, the hatching is what is
 * still free. A full one says so in words too. */
export function TrackColumns({ data, unit, style, slot: s = 1, height = 200 }: { data: { label: string; value: number; max: number }[]; unit: string; style?: NumberStyle; slot?: Slot; height?: number }) {
  const [active, setActive] = useState<number | null>(null);
  const f = useFormat(style);
  const share = (d: { value: number; max: number }) => (d.max ? Math.min(1, d.value / d.max) : 0);
  return (
    <div className="flex">
      {data.map((d, i) => {
        const p = share(d);
        return (
          <div key={d.label} className="min-w-0 flex-1">
            <p aria-hidden className={cn("mb-2 text-center type-small tabular-nums transition-colors", active === i ? "text-ink-strong" : "text-ink-3")}>{Math.round(p * 100)}%</p>
            <div style={{ height }}>
              <Col i={i} n={data.length} active={active} setActive={setActive} label={`${d.label}: ${f.full(d.value)} of ${f.full(d.max)} ${unit}`} tip={{ title: p >= 1 ? `${d.label}, full` : d.label, rows: [{ name: unit, value: f.full(d.value), slot: s }, { name: "free", value: f.full(Math.max(0, d.max - d.value)) }] }}>
                <span className="relative block h-full w-full max-w-10 overflow-hidden rounded-control bg-field bg-hatch">
                  <span className={cn("absolute inset-x-0 bottom-0 rounded-control", GROW)} style={{ height: `${p * 100}%`, background: fill(s) }} />
                </span>
              </Col>
            </div>
            <p aria-hidden className={cn("pt-2 text-center type-axis transition-colors", active === i ? "text-ink" : "text-ink-3")}>{d.label}</p>
          </div>
        );
      })}
    </div>
  );
}
