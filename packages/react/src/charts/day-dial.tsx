"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { cn } from "../cn.ts";
import { fill, useFormat, type NumberStyle, type Slot } from "./core.tsx";
import { usePlay } from "./play.ts";

/* ---------- Day dial ---------- a day as a clock of 24 hours. Every tick is a slice of it, as long as what happened
 * then. Sweep the hand to add the day up. `play` lets it turn by itself until someone takes the hand. */
const MID = 130;
const INNER = 74;
const LONG = 34;
const round = (n: number) => n.toFixed(2); // the server and the browser differ in the last digits
const clock = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(Math.floor(minutes % 60)).padStart(2, "0")}`;

export function DayDial({ values, label, style, slot: s = 1, play, className }: { values: number[]; label: string; style?: NumberStyle; slot?: Slot; play?: boolean; className?: string }) {
  const { ref, at, take, release } = usePlay({ play, seconds: 16, start: 0.6, way: "round" });
  const f = useFormat(style);
  const n = values.length;
  const max = Math.max(...values) || 1;
  const now = Math.min(n - 1, Math.floor(at * n));
  // Everything up to the hand, with the slice it is in counted as far as it has come.
  const sum = values.slice(0, now).reduce((a, b) => a + b, 0) + values[now] * (at * n - now);
  const time = clock(at * 1440);
  const hand = at * Math.PI * 2 - Math.PI / 2;
  const on = (angle: number, r: number) => ({ x: round(MID + Math.cos(angle) * r), y: round(MID + Math.sin(angle) * r) });

  const point = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    take(Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) / (Math.PI * 2) + 0.25);
  };
  const key = (e: KeyboardEvent) => {
    const to = { ArrowRight: at + 1 / n, ArrowUp: at + 1 / n, ArrowLeft: at - 1 / n, ArrowDown: at - 1 / n, Home: 0, End: 1 - 1 / n }[e.key];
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
      aria-valuemax={1440}
      aria-valuenow={Math.round(at * 1440)}
      aria-valuetext={`${f.full(sum)} by ${time}`}
      onPointerDown={point}
      onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons > 0) && point(e)}
      onPointerLeave={release}
      onFocus={() => take(at)}
      onKeyDown={key}
      onBlur={release}
      className={cn("focus-ring relative mx-auto aspect-square w-full max-w-72 cursor-grab touch-pan-y rounded-full select-none active:cursor-grabbing", className)}
    >
      <svg viewBox="0 0 260 260" aria-hidden className="block size-full overflow-visible">
        {values.map((v, i) => {
          const angle = ((i + 0.5) / n) * Math.PI * 2 - Math.PI / 2;
          const far = Math.abs(i + 0.5 - at * n);
          const near = Math.exp(-(Math.min(far, n - far) ** 2) / 9); // the ticks rise as the hand passes
          const from = on(angle, INNER);
          const to = on(angle, INNER + 4 + (v / max) * LONG + near * 9);
          const past = i + 0.5 <= at * n;
          return <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y} strokeWidth={2.6} strokeLinecap="round" stroke={past ? fill(s) : "var(--color-tick)"} strokeOpacity={past ? round(0.4 + 0.6 * Math.max(near, v / max)) : 1} />;
        })}
        {[0, 6, 12, 18].map((h) => {
          const p = on((h / 24) * Math.PI * 2 - Math.PI / 2, INNER - 13);
          return <text key={h} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="central" fill="var(--color-ink-3)" className="type-axis tabular-nums">{h}</text>;
        })}
        <line x1={on(hand, INNER - 4).x} y1={on(hand, INNER - 4).y} x2={on(hand, INNER + LONG + 14).x} y2={on(hand, INNER + LONG + 14).y} stroke="var(--color-ink-strong)" strokeWidth={2} strokeLinecap="round" />
        <circle cx={on(hand, INNER + LONG + 14).x} cy={on(hand, INNER + LONG + 14).y} r={4.5} fill="var(--color-ink-strong)" stroke="var(--color-raised)" strokeWidth={2} />
      </svg>
      <div aria-hidden className="pointer-events-none absolute inset-0 grid place-content-center text-center">
        <span className="type-small tabular-nums text-ink-3">{time}</span>
        <span className="type-figure tabular-nums text-ink-strong">{f.full(sum)}</span>
      </div>
    </div>
  );
}
