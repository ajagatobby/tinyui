"use client";

import { useState } from "react";
import { cn } from "../cn.ts";
import { RollingNumber } from "../motion.tsx";
import { fill, slot, useFormat, type NumberStyle, type Slot } from "./core.tsx";

const TURN = "transition-[stroke-dasharray,opacity] duration-500 ease-move";

/* ---------- Goal rings ---------- two to four goals at once, each a ring that closes. Past the goal it stays closed and
 * the number says how far. For one goal, use Gauge. */
export function GoalRings({ goals, label }: { goals: { name: string; value: number; goal: number; slot?: Slot; style?: NumberStyle }[]; label: string }) {
  const [at, setAt] = useState<number | null>(null);
  const share = (g: { value: number; goal: number }) => (g.goal ? g.value / g.goal : 0);
  const shown = goals[at ?? 0];
  return (
    <div className="@container">
      <div className="flex flex-col items-center gap-x-8 gap-y-5 @sm:flex-row">
        <div role="img" aria-label={`${label}. ${goals.map((g) => `${g.name}: ${Math.round(share(g) * 100)}%`).join(", ")}`} className="relative grid size-44 shrink-0 place-items-center">
          <svg viewBox="0 0 160 160" aria-hidden className="absolute inset-0 -rotate-90" fill="none" strokeWidth={13} strokeLinecap="round">
            {goals.map((g, i) => {
              const r = 72 - i * 16;
              const round = 2 * Math.PI * r;
              const full = Math.min(1, share(g));
              const color = fill(g.slot ?? slot(i));
              return (
                <g key={g.name} onPointerEnter={() => setAt(i)} onPointerLeave={() => setAt(null)} className={cn("transition-opacity duration-150", at !== null && at !== i && "opacity-30")}>
                  <circle cx={80} cy={80} r={r} stroke={color} strokeOpacity={0.16} />
                  {/* Round ends stick out by half the width, so a nearly closed ring would look closed. */}
                  <circle cx={80} cy={80} r={r} stroke={color} strokeDasharray={`${full >= 1 ? round : Math.max(0.01, Math.min(full * round, round - 16))} ${round}`} className={cn(TURN, full === 0 && "opacity-0")} />
                </g>
              );
            })}
          </svg>
          {goals.length < 4 && <RollingNumber value={`${Math.round(share(shown) * 100)}%`} className="type-title text-ink-strong" />}
        </div>
        <ul className="grid w-full min-w-0 flex-1 divide-y divide-line">
          {goals.map((g, i) => <Goal key={g.name} {...g} color={fill(g.slot ?? slot(i))} dim={at !== null && at !== i} onOver={(over) => setAt(over ? i : null)} />)}
        </ul>
      </div>
    </div>
  );
}

function Goal({ name, value, goal, style, color, dim, onOver }: { name: string; value: number; goal: number; style?: NumberStyle; color: string; dim: boolean; onOver: (over: boolean) => void }) {
  const f = useFormat(style);
  return (
    <li onPointerEnter={() => onOver(true)} onPointerLeave={() => onOver(false)} className={cn("flex items-center gap-2 py-2.5 type-control whitespace-nowrap transition-opacity duration-150", dim && "opacity-45")}>
      <span aria-hidden className="size-2 rounded-full" style={{ background: color }} />
      <span className="truncate text-ink-2">{name}</span>
      <span className="ml-auto tabular-nums text-ink-3"><RollingNumber value={f.full(value)} className="text-ink-strong" /> of {f.full(goal)}</span>
    </li>
  );
}

/* ---------- Radial bars ---------- a short ranking as arcs. The longest goes three quarters around, and the names stand
 * in the quarter that is left. Prettier than RankedBars and harder to compare: for five or six, not for twenty. */
export function RadialBars({ data, style, label, max }: { data: { name: string; value: number; slot?: Slot }[]; style?: NumberStyle; label: string; max?: number }) {
  const [at, setAt] = useState<number | null>(null);
  const f = useFormat(style);
  const top = max ?? Math.max(...data.map((d) => d.value));
  const step = Math.min(16, 78 / data.length);
  return (
    <div role="img" aria-label={`${label}. ${data.map((d) => `${d.name}: ${f.full(d.value)}`).join(", ")}`} className="mx-auto w-full max-w-72">
      <svg viewBox="0 0 220 220" aria-hidden className="block w-full" fill="none" strokeLinecap="round">
        {data.map((d, i) => {
          const r = 102 - i * step;
          const round = 2 * Math.PI * r;
          const color = fill(d.slot ?? slot(i));
          return (
            <g key={d.name} onPointerEnter={() => setAt(i)} onPointerLeave={() => setAt(null)} className={cn("transition-opacity duration-150", at !== null && at !== i && "opacity-30")}>
              <g strokeWidth={step - 5} transform="rotate(-90 110 110)">
                <circle cx={110} cy={110} r={r} stroke="var(--color-field)" strokeDasharray={`${round * 0.75} ${round}`} />
                <circle cx={110} cy={110} r={r} stroke={color} strokeDasharray={`${Math.max(0.01, (d.value / top) * round * 0.75)} ${round}`} className={TURN} />
              </g>
              <text x={98} y={110 - r} textAnchor="end" dominantBaseline="central" className="type-axis" fill="var(--color-ink-3)">
                {d.name}<tspan dx={5} fill="var(--color-ink)" className="tabular-nums">{f.short(d.value)}</tspan>
              </text>
              {/* Takes the pointer, also between the arcs. */}
              <circle cx={110} cy={110} r={r} stroke="transparent" strokeWidth={step} pointerEvents="stroke" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
