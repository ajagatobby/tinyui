"use client";

import { useFormat, type NumberStyle } from "./core.tsx";

/* ---------- Gauge ---------- one value against its limit, drawn with the same ticks as Score */
const TICKS = 41;
const TONES = { good: "var(--color-good)", fair: "var(--color-accent)", warn: "var(--color-warn)", bad: "var(--color-bad)" };

export function Gauge({ value, max, goal, label, tone = "fair", style }: { value: number; max: number; goal?: { value: number; label: string }; label: string; tone?: keyof typeof TONES; style?: NumberStyle }) {
  const f = useFormat(style);
  const share = Math.min(1, Math.max(0, value / max));
  const filled = Math.round(share * TICKS);
  // A half circle, left to right.
  const point = (t: number, r: number) => [100 - r * Math.cos(Math.PI * t), 96 - r * Math.sin(Math.PI * t)].map((n) => n.toFixed(2));
  const line = (t: number, from: number, to: number) => {
    const [x1, y1] = point(t, from);
    const [x2, y2] = point(t, to);
    return { x1, y1, x2, y2 };
  };
  return (
    <div className="mx-auto w-full max-w-64">
      <div className="relative">
        <svg viewBox="0 0 200 100" role="img" aria-label={`${label}: ${f.full(value)} of ${f.full(max)}${goal ? `. ${goal.label}: ${f.full(goal.value)}` : ""}`} className="block w-full overflow-visible">
          {Array.from({ length: TICKS }, (_, i) => <line key={i} {...line(i / (TICKS - 1), 76, 92)} stroke={i < filled ? TONES[tone] : "var(--color-tick)"} strokeWidth={3.5} strokeLinecap="round" />)}
          {goal && <line {...line(goal.value / max, 70, 99)} stroke="var(--color-ink-strong)" strokeWidth={2} strokeLinecap="round" />}
        </svg>
        <div aria-hidden className="absolute inset-x-0 bottom-0 text-center">
          <span className="block type-figure text-ink-strong">{f.short(value)}</span>
          <span className="block type-small text-ink-3">{label}</span>
        </div>
      </div>
      <div aria-hidden className="mt-2 flex justify-between type-axis tabular-nums text-ink-3">
        <span>{f.short(0)}</span>
        {goal && <span className="flex items-center gap-1.5 text-ink-2"><span className="h-2.5 w-0.5 rounded-full bg-ink-strong" />{goal.label} {f.short(goal.value)}</span>}
        <span>{f.short(max)}</span>
      </div>
    </div>
  );
}
