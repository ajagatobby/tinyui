"use client";

import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "../cn.ts";
import { Legend, Tip, fill, slot, ticks, useFormat, useWidth, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Scatter ---------- does one number go with another? `size` is optional and sets the dot's area. */
export type ScatterPoint = { name: string; x: number; y: number; size?: number; group?: string };

export function Scatter({ points, groups, xName, yName, xStyle, yStyle, height = 260 }: { points: ScatterPoint[]; groups?: { name: string; slot?: Slot }[]; xName: string; yName: string; xStyle?: NumberStyle; yStyle?: NumberStyle; height?: number }) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [at, setAt] = useState<number | null>(null);
  const [fx, fy] = [useFormat(xStyle), useFormat(yStyle)];
  const xs = ticks(Math.max(...points.map((p) => p.x)) * 1.04);
  const ys = ticks(Math.max(...points.map((p) => p.y)) * 1.04);
  const left = Math.max(...ys.map((s) => fy.short(s).length)) * 6.5 + 12;
  const x = (v: number) => left + (v / xs[xs.length - 1]) * (width - left - 12);
  const y = (v: number) => 8 + (1 - v / ys[ys.length - 1]) * (height - 8);
  const most = Math.max(1, ...points.map((p) => p.size ?? 0));
  const r = (p: ScatterPoint) => (p.size === undefined ? 5 : 4 + 12 * Math.sqrt(p.size / most));
  const color = (p: ScatterPoint) => {
    const i = groups?.findIndex((g) => g.name === p.group) ?? 0;
    return (groups?.[i]?.slot ?? slot(Math.max(0, i))) as Slot;
  };
  // Left to right, so the arrow keys follow the picture.
  const order = points.map((_, i) => i).sort((a, b) => points[a].x - points[b].x);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const far = (i: number) => Math.hypot(x(points[i].x) - (e.clientX - box.left), y(points[i].y) - (e.clientY - box.top)) - r(points[i]);
    const best = order.reduce((a, b) => (far(b) < far(a) ? b : a));
    setAt(far(best) < 24 ? best : null);
  };
  const key = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const now = at === null ? (d > 0 ? -1 : order.length) : order.indexOf(at);
    setAt(order[Math.min(order.length - 1, Math.max(0, now + d))]);
  };
  const p = at === null ? null : points[at];
  return (
    <>
      <p aria-hidden className="mb-2 type-axis text-ink-3">{yName}</p>
      <div ref={ref} tabIndex={0} role="group" aria-label={`${yName} against ${xName}, ${points.length} points. Use the arrow keys to read each one.`} onPointerMove={move} onPointerLeave={() => setAt(null)} onKeyDown={key} onBlur={() => setAt(null)} className="focus-ring relative rounded-chip" style={{ height: height + 24 }}>
        {width > 0 && (
          <svg aria-hidden width={width} height={height + 24} className="block overflow-visible">
            {ys.map((s) => (
              <g key={s}>
                <line x1={left} x2={width} y1={y(s)} y2={y(s)} stroke="var(--color-line-strong)" strokeDasharray={s === 0 ? undefined : "1 3"} />
                <text x={left - 12} y={y(s) + 4} textAnchor="end" className="fill-ink-3 type-axis tabular-nums">{fy.short(s)}</text>
              </g>
            ))}
            {xs.map((s) => <text key={s} x={x(s)} y={height + 20} textAnchor={s === 0 ? "start" : "middle"} className="fill-ink-3 type-axis tabular-nums">{fx.short(s)}</text>)}
            {p && <path d={`M${left} ${y(p.y)}H${x(p.x)}V${y(0)}`} fill="none" stroke="var(--color-ink-4)" strokeDasharray="2 3" />}
            {/* Big ones first, so small ones stay on top. */}
            {points.map((q, i) => [q, i] as const).sort(([a], [b]) => (b.size ?? 0) - (a.size ?? 0)).map(([q, i]) => <circle key={q.name} cx={x(q.x)} cy={y(q.y)} r={r(q)} fill={fill(color(q))} fillOpacity={at === i ? 1 : 0.72} stroke="var(--color-raised)" strokeWidth={1.5} className={cn("transition-opacity", at !== null && at !== i && "opacity-40")} />)}
          </svg>
        )}
        {p && <Tip title={p.name} rows={[{ name: yName.toLowerCase(), value: fy.full(p.y), slot: color(p) }, { name: xName.toLowerCase(), value: fx.full(p.x) }]} style={{ top: Math.max(0, y(p.y) - 70), ...(x(p.x) < width / 2 ? { left: x(p.x) + r(p) + 8 } : { right: width - x(p.x) + r(p) + 8 }) }} />}
      </div>
      <p aria-hidden className="mt-1 text-right type-axis text-ink-3">{xName}</p>
      {groups && groups.length > 1 && <Legend className="mt-3 justify-center" items={groups.map((g, i) => ({ name: g.name, slot: g.slot ?? slot(i) }))} />}
    </>
  );
}
