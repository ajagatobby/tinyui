import type { ReactNode } from "react";
import { cn } from "./cn.ts";
import type { Tone } from "./data.tsx";
import { AvatarGroup } from "./feedback.tsx";
import { RollingNumber } from "./motion.tsx";

const STROKE: Record<Tone, string> = { neutral: "stroke-ink-strong", good: "stroke-good", fair: "stroke-fair", warn: "stroke-warn", bad: "stroke-bad" };
const SIZE = { sm: "size-5", md: "size-9", lg: "size-14" };

/* ---------- Ring ---------- how many out of how many, in up to 8 pieces with the count in the middle.
 * A few done is never shown as none, and nearly all is never shown as all. */
export function Ring({ value, max, label, tone = "neutral", size = "md" }: { value: number; max: number; label: string; tone?: Tone; size?: keyof typeof SIZE }) {
  const n = Math.min(8, Math.max(1, Math.round(max)));
  const share = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const filled = share === 0 ? 0 : share === 1 ? n : Math.min(n - 1, Math.max(1, Math.round(share * n)));
  // Round ends stick out by half the stroke, so the gap is measured wider than it looks.
  const gap = n === 1 ? 0.01 : size === "sm" ? 34 : 27;
  const at = (deg: number) => [18 + 15.5 * Math.sin((deg * Math.PI) / 180), 18 - 15.5 * Math.cos((deg * Math.PI) / 180)].map((v) => v.toFixed(2)).join(" ");
  const arcs = Array.from({ length: n }, (_, i) => {
    const step = 360 / n;
    return `M${at(i * step + gap / 2)}A15.5 15.5 0 ${step - gap > 180 ? 1 : 0} 1 ${at((i + 1) * step - gap / 2)}`;
  });
  return (
    <span role="img" aria-label={`${label}: ${value} of ${max}`} className={cn("relative inline-grid shrink-0 place-items-center", SIZE[size])}>
      <svg aria-hidden viewBox="0 0 36 36" className="absolute inset-0" fill="none" strokeWidth={size === "sm" ? 5 : 3.5} strokeLinecap="round">
        {arcs.map((d) => <path key={d} d={d} className="stroke-tick" />)}
        {/* They light up one after the other, clockwise. Going down they all leave at once, because leaving is quicker. */}
        {arcs.map((d, i) => <path key={d} d={d} className={cn(STROKE[tone], "transition-opacity ease-ui", i < filled ? "duration-200" : "opacity-0 duration-100")} style={{ transitionDelay: i < filled ? `${i * 30}ms` : "0ms" }} />)}
      </svg>
      {size !== "sm" && <span aria-hidden className={cn("relative text-ink-strong", size === "lg" ? "type-title" : "type-small")}><RollingNumber value={String(value)} /></span>}
    </span>
  );
}

/* ---------- Stage strip ---------- where the work is stuck: one cell per stage. With `onChange` each cell also
 * filters the list under it, and a second click clears it. */
export type Stage = { value: string; title: string; note?: ReactNode; count: number; of: number; tone?: Tone; people?: { name: string; src?: string }[] };

/* Whole rows at every width: 4 goes 1, 2 by 2, then 4 across, never 3 and 1. */
const COLUMNS: Record<number, string> = { 2: "@md:grid-cols-2", 3: "@2xl:grid-cols-3", 4: "@md:grid-cols-2 @4xl:grid-cols-4", 5: "@5xl:grid-cols-5" };

export function StageStrip({ label, stages, value, onChange, className }: { label: string; stages: Stage[]; value?: string | null; onChange?: (value: string | null) => void; className?: string }) {
  return (
    <div role="group" aria-label={label} className={cn("@container", className)}>
      <div className={cn("grid gap-px bg-line", COLUMNS[stages.length])}>
        {stages.map((s) => {
          const on = value === s.value;
          const inner = (
            <>
              <Ring value={s.count} max={s.of} label={s.title} tone={s.tone} />
              <span className="min-w-0 flex-1">
                <span className="block truncate type-control text-ink">{s.title}</span>
                {s.note && <span className="mt-0.5 block truncate type-small text-ink-3">{s.note}</span>}
              </span>
              {s.people && <AvatarGroup size="sm" max={2} people={s.people} />}
            </>
          );
          const cell = "flex min-w-0 items-center gap-3 p-4 text-left";
          // The avatars are cut out in the colour behind them, so that changes with the cell.
          return onChange ? (
            <button key={s.value} type="button" aria-pressed={on} onClick={() => onChange(on ? null : s.value)} className={cn(cell, "focus-ring-in", on ? "bg-selected [--color-raised:var(--color-selected)]" : "bg-raised hover:bg-hover hover:[--color-raised:var(--color-hover)]")}>{inner}</button>
          ) : (
            <div key={s.value} className={cn(cell, "bg-raised")}>{inner}</div>
          );
        })}
      </div>
    </div>
  );
}
