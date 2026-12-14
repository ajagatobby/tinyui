"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type KeyboardEvent } from "react";
import { cn } from "../cn.ts";
import { MOVE } from "../motion.tsx";
import { Legend, Tip, fill, slot, useFormat, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Radar chart ---------- the shape of something, on three to eight scales that all run from 0 to `max`. Good
 * for "which side is weak", not for exact values. Up to three shapes. */
const MID = 110;
const R = 84;

export function RadarChart({ axes, series, max = 100, style, label }: { axes: string[]; series: { name: string; values: number[]; slot?: Slot }[]; max?: number; style?: NumberStyle; label: string }) {
  const [at, setAt] = useState<number | null>(null);
  const still = useReducedMotion();
  const f = useFormat(style);
  const n = axes.length;
  const on = (i: number, r: number) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return { x: MID + Math.cos(a) * r, y: MID + Math.sin(a) * r };
  };
  const shape = (r: (i: number) => number) => `${axes.map((_, i) => `${i ? "L" : "M"}${on(i, r(i)).x.toFixed(2)} ${on(i, r(i)).y.toFixed(2)}`).join("")}Z`;
  const far = (v: number) => (Math.min(max, Math.max(0, v)) / max) * R;
  const color = (i: number) => fill(series[i].slot ?? slot(i));
  const key = (e: KeyboardEvent) => {
    const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!by) return;
    e.preventDefault();
    setAt((v) => ((v ?? (by > 0 ? -1 : 0)) + by + n) % n);
  };
  return (
    <>
      <div tabIndex={0} role="group" aria-label={`${label}. Use the arrow keys to read each side.`} onKeyDown={key} onBlur={() => setAt(null)} onPointerLeave={() => setAt(null)} className="focus-ring relative mx-auto w-full max-w-72 rounded-control">
        <svg viewBox="-20 0 260 220" aria-hidden className="block w-full overflow-visible">
          {[1, 0.75, 0.5, 0.25].map((s) => <path key={s} d={shape(() => R * s)} fill="none" stroke="var(--color-line-strong)" strokeDasharray={s === 1 ? undefined : "1 3"} strokeLinecap="round" />)}
          {axes.map((a, i) => <line key={a} x1={MID} y1={MID} x2={on(i, R).x} y2={on(i, R).y} stroke={at === i ? "var(--color-ink-3)" : "var(--color-line-strong)"} />)}
          {series.map((s, i) => (
            <g key={s.name}>
              <motion.path initial={false} animate={{ d: shape((k) => far(s.values[k])) }} transition={still ? { duration: 0 } : { ...MOVE, duration: 0.45 }} fill={color(i)} fillOpacity={i ? 0.06 : 0.18} stroke={color(i)} strokeWidth={2} strokeLinejoin="round" />
              {s.values.map((v, k) => <motion.circle key={axes[k]} initial={false} animate={{ cx: on(k, far(v)).x, cy: on(k, far(v)).y, r: at === k ? 4.5 : 2.5 }} transition={still ? { duration: 0 } : { ...MOVE, duration: 0.45 }} fill={color(i)} stroke="var(--color-raised)" strokeWidth={at === k ? 2 : 0} />)}
            </g>
          ))}
          {axes.map((a, i) => {
            const p = on(i, R + 12);
            const side = Math.round((p.x - MID) / 20);
            return <text key={a} x={p.x} y={p.y} textAnchor={side > 0 ? "start" : side < 0 ? "end" : "middle"} dominantBaseline="central" fill={at === i ? "var(--color-ink)" : "var(--color-ink-3)"} className="type-axis">{a}</text>;
          })}
          {/* One slice of the circle per side, so you do not have to hit the point. */}
          {axes.map((a, i) => {
            const [p, q] = [on(i - 0.5, R + 24), on(i + 0.5, R + 24)];
            return <path key={a} d={`M${MID} ${MID}L${p.x.toFixed(2)} ${p.y.toFixed(2)}A${R + 24} ${R + 24} 0 0 1 ${q.x.toFixed(2)} ${q.y.toFixed(2)}Z`} fill="transparent" onPointerEnter={() => setAt(i)} />;
          })}
        </svg>
        {at !== null && <Tip title={axes[at]} rows={series.map((s, i) => ({ name: s.name, value: f.full(s.values[at]), slot: s.slot ?? slot(i) }))} className={cn("-translate-y-1/2", on(at, R).x > MID + 1 ? "-translate-x-[calc(100%+16px)]" : "translate-x-4")} style={{ left: `${((on(at, far(Math.max(...series.map((s) => s.values[at])))).x + 20) / 260) * 100}%`, top: `${(on(at, far(Math.max(...series.map((s) => s.values[at])))).y / 220) * 100}%` }} />}
      </div>
      {series.length > 1 && <Legend className="mt-4 justify-center" items={series.map((s, i) => ({ name: s.name, slot: s.slot ?? slot(i) }))} />}
    </>
  );
}
