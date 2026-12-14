"use client";

import { useId, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "../cn.ts";
import { fill, slot, ticks, useFormat, useWidth, type NumberStyle, type Slot } from "./core.tsx";
import { usePlay } from "./play.ts";

/* ---------- Scrub chart ---------- lines you can travel through. What has happened is in colour, what comes after is
 * still grey, and the values ride along with the line. `play` moves it until someone takes over. */
const TAG = 26; // the least room between two values

/** A curve through all the points. x runs evenly, so the same sums give the exact height anywhere on it. */
function curve(v: number[]) {
  const p = (i: number) => v[Math.min(v.length - 1, Math.max(0, i))];
  const piece = (i: number) => [p(i), p(i) + (p(i + 1) - p(i - 1)) / 6, p(i + 1) - (p(i + 2) - p(i)) / 6, p(i + 1)];
  const value = (at: number) => {
    const i = Math.min(v.length - 2, Math.floor(at * (v.length - 1)));
    const t = at * (v.length - 1) - i;
    const [a, b, c, d] = piece(i);
    return a * (1 - t) ** 3 + 3 * b * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + d * t ** 3;
  };
  const path = (w: number, y: (n: number) => number) =>
    v.slice(1).reduce((d, _, i) => {
      const [, b, c, e] = piece(i);
      const x = (t: number) => (((i + t) / (v.length - 1)) * w).toFixed(1);
      return `${d}C${x(1 / 3)} ${y(b).toFixed(1)} ${x(2 / 3)} ${y(c).toFixed(1)} ${x(1)} ${y(e).toFixed(1)}`;
    }, `M0 ${y(v[0]).toFixed(1)}`);
  return { value, path };
}

export function ScrubChart({ series, labels, label, style, height = 220, play, className }: { series: { name: string; values: number[]; slot?: Slot }[]; labels: string[]; label: string; style?: NumberStyle; height?: number; play?: boolean; className?: string }) {
  const { ref, at, take, release } = usePlay({ play, seconds: 7, start: 0.62, way: "swing" });
  const [box, width] = useWidth<HTMLDivElement>();
  const id = useId();
  const f = useFormat(style);
  const steps = ticks(Math.max(...series.flatMap((s) => s.values)) * 1.05, 4);
  const top = steps[steps.length - 1];
  const y = (v: number) => height - (v / top) * height;
  const lines = series.map((s, i) => ({ ...s, color: fill(s.slot ?? slot(i)), ...curve(s.values) }));
  const now = Math.round(at * (labels.length - 1));
  const x = at * width;

  // The values sit at their line, and make room for each other where lines come close.
  const tags = lines.map((l) => ({ name: l.name, color: l.color, value: l.value(at), top: y(l.value(at)) })).sort((a, b) => a.top - b.top);
  tags.forEach((t, i) => (t.top = Math.max(t.top, i ? tags[i - 1].top + TAG : 12)));
  for (let i = tags.length - 1; i >= 0; i--) tags[i].top = Math.min(tags[i].top, i === tags.length - 1 ? height - 12 : tags[i + 1].top - TAG);
  const flip = x > width - 150;

  const point = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    take((e.clientX - r.left) / r.width);
  };
  const key = (e: KeyboardEvent) => {
    const one = 1 / (labels.length - 1);
    const to = { ArrowRight: (now + 1) * one, ArrowUp: (now + 1) * one, ArrowLeft: (now - 1) * one, ArrowDown: (now - 1) * one, Home: 0, End: 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    take(to);
  };
  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={labels.length - 1}
      aria-valuenow={now}
      aria-valuetext={`${labels[now]}: ${lines.map((l) => `${l.name} ${f.full(l.values[now])}`).join(", ")}`}
      onPointerDown={point}
      onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons > 0) && point(e)}
      onPointerLeave={release}
      onFocus={() => take(at)}
      onKeyDown={key}
      onBlur={release}
      className={cn("focus-ring cursor-ew-resize touch-pan-y rounded-control pt-8 select-none", className)}
    >
      <div ref={box} aria-hidden className="relative" style={{ height }}>
        {steps.map((s) => <span key={s} className={cn("absolute inset-x-0 border-t", s ? "border-dotted border-line-strong" : "border-line-strong")} style={{ bottom: `${(s / top) * 100}%` }} />)}
        {width > 0 && (
          <>
            <svg width={width} height={height} className="absolute inset-0 block overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <defs>
                <clipPath id={`${id}-past`}><rect x={-4} y={-40} width={x + 4} height={height + 44} /></clipPath>
                <linearGradient id={`${id}-fade`} x1="0" x2="0" y1="0" y2="1"><stop stopColor={lines[0].color} stopOpacity={0.22} /><stop offset="1" stopColor={lines[0].color} stopOpacity={0} /></linearGradient>
              </defs>
              {lines.map((l) => <path key={l.name} d={l.path(width, y)} stroke="var(--color-line-strong)" strokeWidth={2} />)}
              <g clipPath={`url(#${id}-past)`}>
                <path d={`${lines[0].path(width, y)}V${height}H0Z`} fill={`url(#${id}-fade)`} />
                {lines.map((l) => <path key={l.name} d={l.path(width, y)} stroke={l.color} strokeWidth={2.25} />)}
              </g>
              <line x1={x} x2={x} y1={-8} y2={height} stroke="var(--color-ink-strong)" strokeWidth={1.5} />
              {lines.map((l) => <circle key={l.name} cx={x} cy={y(l.value(at))} r={4.5} fill={l.color} stroke="var(--color-raised)" strokeWidth={2} />)}
            </svg>
            <span className="absolute -top-8 rounded-chip bg-solid px-2 py-1 type-axis whitespace-nowrap tabular-nums text-on-ink" style={{ left: x, transform: `translateX(${(-at * 100).toFixed(1)}%)` }}>{labels[now]}</span>
            {tags.map((t) => (
              <span key={t.name} className="absolute flex items-center gap-1.5 rounded-chip bg-pop px-1.5 py-0.5 type-small whitespace-nowrap shadow-thumb" style={{ top: t.top, left: x, transform: `translate(${flip ? "calc(-100% - 12px)" : "12px"}, -50%)` }}>
                <span className="size-2 rounded-full" style={{ background: t.color }} />
                <span className="tabular-nums text-ink-strong">{f.full(t.value)}</span>
                <span className="text-ink-3">{t.name}</span>
              </span>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
