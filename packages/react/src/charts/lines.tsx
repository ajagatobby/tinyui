"use client";

import { useId, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cn } from "../cn.ts";
import { Legend, Tip, fill, slot, ticks, useFormat, useWidth, type NumberStyle, type Slot, type TipRow } from "./core.tsx";

const path = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
/** A line that stops where there is no value, and starts again after it. */
const broken = (values: (number | null)[], x: (i: number) => number, y: (v: number) => number) => values.map((v, i) => (v === null ? "" : `${i && values[i - 1] !== null ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`)).join("");

export type LineSeries = { name: string; values: number[]; slot?: Slot; dashed?: boolean };
/** `null` is a day with nothing to measure: a gap in the line, not a zero. */
export type GapSeries = Omit<LineSeries, "values"> & { values: (number | null)[] };

/** The axes, crosshair, tooltip and arrow keys that line and area charts share. */
function Frame({ label, labels, max, style, height, title = (i) => labels[i], rows, children }: { title?: (i: number) => string; label: string; labels: string[]; max: number; style?: NumberStyle; height: number; rows: (i: number) => TipRow[]; children: (x: (i: number) => number, y: (v: number) => number, at: number | null) => ReactNode }) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [at, setAt] = useState<number | null>(null);
  const f = useFormat(style);
  const steps = ticks(max);
  const top = steps[steps.length - 1];
  const left = Math.max(...steps.map((s) => f.short(s).length)) * 6.5 + 12;
  const n = labels.length;
  const x = (i: number) => left + (i / Math.max(1, n - 1)) * (width - left - 6);
  const y = (v: number) => 8 + (1 - v / top) * (height - 8);
  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor((width - left) / 64))));
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const px = e.clientX - e.currentTarget.getBoundingClientRect().left;
    setAt(Math.min(n - 1, Math.max(0, Math.round(((px - left) / (width - left - 6)) * (n - 1)))));
  };
  const key = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    setAt((v) => Math.min(n - 1, Math.max(0, (v ?? (d > 0 ? -1 : n)) + d)));
  };
  return (
    <div ref={ref} tabIndex={0} role="group" aria-label={`${label}. Use the arrow keys to read each point.`} onPointerMove={move} onPointerLeave={() => setAt(null)} onKeyDown={key} onBlur={() => setAt(null)} className="focus-ring relative rounded-chip" style={{ height: height + 24 }}>
      {width > 0 && (
        <svg aria-hidden width={width} height={height + 24} className="block overflow-visible">
          {steps.map((s) => (
            <g key={s}>
              <line x1={left} x2={width} y1={y(s)} y2={y(s)} stroke="var(--color-line-strong)" strokeDasharray={s === 0 ? undefined : "1 3"} />
              <text x={left - 12} y={y(s) + 4} textAnchor="end" className="fill-ink-3 type-axis tabular-nums">{f.short(s)}</text>
            </g>
          ))}
          {labels.map((l, i) => i % every === 0 && <text key={l} x={x(i)} y={height + 20} textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"} className={cn("type-axis", at === i ? "fill-ink" : "fill-ink-3")}>{l}</text>)}
          {at !== null && <line x1={x(at)} x2={x(at)} y1={8} y2={height} stroke="var(--color-ink-4)" />}
          {children(x, y, at)}
        </svg>
      )}
      {at !== null && <Tip title={title(at)} rows={rows(at)} className="top-2" style={at < n / 2 ? { left: x(at) + 10 } : { right: width - x(at) + 10 }} />}
    </div>
  );
}

const Dot = ({ cx, cy, color }: { cx: number; cy: number; color: string }) => <circle cx={cx} cy={cy} r={4} fill={color} stroke="var(--color-raised)" strokeWidth={2} />;

/* ---------- Line chart ---------- up to four lines; the crosshair reads every line at once. `goal` draws a target.
 * `running`: the last day is not over, so its stretch is dashed and the tooltip says "so far". */
export function LineChart({ series, labels, style, goal, running, height = 220 }: { running?: boolean; series: GapSeries[]; labels: string[]; style?: NumberStyle; goal?: { value: number; label: string }; height?: number }) {
  const id = useId();
  const f = useFormat(style);
  const last = labels.length - 1;
  const color = (j: number) => fill(series[j].slot ?? slot(j));
  // One line alone is also filled in under it. With more lines that would mix their colours.
  const alone = series.length === 1 && !series[0].values.includes(null) ? (series[0].values as number[]).slice(0, running ? -1 : undefined) : [];
  return (
    <>
      <Frame label={series.map((s) => s.name).join(", ")} labels={labels} max={Math.max(goal?.value ?? 0, ...series.flatMap((s) => s.values.map((v) => v ?? 0)))} style={style} height={height} title={(i) => (running && i === last ? `${labels[i]}, so far` : labels[i])} rows={(i) => series.map((s, j) => ({ name: s.name, value: s.values[i] === null ? "–" : f.full(s.values[i]), slot: s.slot ?? slot(j) }))}>
        {(x, y, at) => (
          <>
            {goal && (
              <>
                <line x1={x(0)} x2={x(last)} y1={y(goal.value)} y2={y(goal.value)} stroke="var(--color-ink-3)" strokeDasharray="5 4" />
                <text x={x(0) + 4} y={y(goal.value) - 6} className="fill-ink-2 type-axis">{goal.label} {f.short(goal.value)}</text>
              </>
            )}
            {alone.length > 1 && (
              <>
                <Under id={id} color={color(0)} />
                <path d={`${path(alone.map((v, i) => [x(i), y(v)]))}L${x(alone.length - 1)},${y(0)}L${x(0)},${y(0)}Z`} fill={`url(#${id})`} />
              </>
            )}
            {series.map((s, j) => {
              const line = { fill: "none", stroke: color(j), strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" } as const;
              const [a, b] = [s.values[last - 1], s.values[last]];
              return (
                <g key={s.name}>
                  <path d={broken(running ? s.values.slice(0, -1) : s.values, x, y)} strokeDasharray={s.dashed ? "2 5" : undefined} {...line} />
                  {running && last > 0 && a !== null && b !== null && <path d={path([[x(last - 1), y(a)], [x(last), y(b)]])} strokeDasharray="2 5" {...line} />}
                </g>
              );
            })}
            {series.map((s, j) => {
              const v = s.values[at ?? last];
              return v !== null && <Dot key={s.name} cx={x(at ?? last)} cy={y(v)} color={color(j)} />;
            })}
          </>
        )}
      </Frame>
      {series.length > 1 && <Legend className="mt-4 justify-center" items={series.map((s, j) => ({ name: s.name, slot: s.slot ?? slot(j) }))} />}
    </>
  );
}

/* ---------- Area chart ---------- parts that add up, over time. One series shows volume. */
export function AreaChart({ series, labels, style, height = 220 }: { series: LineSeries[]; labels: string[]; style?: NumberStyle; height?: number }) {
  const id = useId();
  const f = useFormat(style);
  const color = (j: number) => fill(series[j].slot ?? slot(j));
  // The height of the stack under series j.
  const under = (j: number, i: number) => series.slice(0, j).reduce((a, s) => a + s.values[i], 0);
  const totals = labels.map((_, i) => under(series.length, i));
  return (
    <>
      <Frame
        label={series.map((s) => s.name).join(", ")}
        labels={labels}
        max={Math.max(...totals)}
        style={style}
        height={height}
        rows={(i) => [...series.map((s, j) => ({ name: s.name, value: f.full(s.values[i]), slot: s.slot ?? slot(j) })).reverse(), ...(series.length > 1 ? [{ name: "total", value: f.full(totals[i]) }] : [])]}
      >
        {(x, y, at) =>
          series.map((s, j) => {
            const top = labels.map((_, i) => [x(i), y(under(j + 1, i))] as [number, number]);
            const bottom = labels.map((_, i) => [x(i), y(under(j, i))] as [number, number]).reverse();
            return (
              <g key={s.name}>
                <linearGradient id={`${id}-${j}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={color(j)} stopOpacity={series.length > 1 ? 0.42 : 0.28} />
                  <stop offset="1" stopColor={color(j)} stopOpacity={series.length > 1 ? 0.22 : 0.04} />
                </linearGradient>
                <path d={`${path(top)}${path(bottom).replace("M", "L")}Z`} fill={`url(#${id}-${j})`} />
                <path d={path(top)} fill="none" stroke={color(j)} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
                {at !== null && <Dot cx={x(at)} cy={y(under(j + 1, at))} color={color(j)} />}
              </g>
            );
          })
        }
      </Frame>
      {series.length > 1 && <Legend className="mt-4 justify-center" items={series.map((s, j) => ({ name: s.name, slot: s.slot ?? slot(j) }))} />}
    </>
  );
}

/** The colour of a line, fading out under it. */
const Under = ({ id, color }: { id: string; color: string }) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor={color} stopOpacity={0.2} />
    <stop offset="1" stopColor={color} stopOpacity={0} />
  </linearGradient>
);

/* ---------- Sparkline ---------- the shape only, next to the number it belongs to. `slot` gives it the colour of
 * what it measures, instead of good or bad. */
export function Sparkline({ values: all, label, tone = "good", slot: own, height = 40 }: { values: (number | null)[]; label: string; tone?: "good" | "bad" | "neutral"; slot?: Slot; height?: number }) {
  const id = useId();
  const values = all.filter((v) => v !== null);
  if (values.length < 2) return null; // one point has no shape
  const [min, max] = [Math.min(...values), Math.max(...values)];
  const pts = values.map((v, i) => [(i / Math.max(1, values.length - 1)) * 100, 2 + (1 - (v - min) / (max - min || 1)) * (height - 4)] as [number, number]);
  const color = own ? fill(own) : tone === "neutral" ? "var(--color-ink-3)" : `var(--color-${tone})`;
  return (
    <svg role="img" aria-label={label} viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" className="block w-full overflow-visible" style={{ height }}>
      {own && (
        <>
          <Under id={id} color={color} />
          <path d={`${path(pts)}L100,${height}L0,${height}Z`} fill={`url(#${id})`} />
        </>
      )}
      <path d={path(pts)} fill="none" stroke={color} strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
