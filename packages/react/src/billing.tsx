"use client";

import { Check } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "./button.tsx";
import { cn } from "./cn.ts";
import { SegmentedTabs } from "./controls.tsx";
import { Badge, type Hue } from "./data.tsx";
import { RollingNumber } from "./motion.tsx";

/* ---------- Meter ---------- what is used of a limit, and what it went to. Point at a part to pick it out. Without
 * parts, use Progress. */
export function Meter({ label, parts, max, unit, note, className }: { label: string; parts: { name: string; value: number; hue?: Hue }[]; max: number; unit?: string; note?: ReactNode; className?: string }) {
  const [on, setOn] = useState<string | null>(null);
  const used = parts.reduce((a, p) => a + p.value, 0);
  const share = used / max;
  const write = (n: number) => `${n.toLocaleString("en-US")}${unit ? ` ${unit}` : ""}`;
  const picked = parts.find((p) => p.name === on);
  return (
    <div className={className}>
      <div className="mb-2 flex items-baseline justify-between gap-4 type-control">
        <span className="text-ink">{label}</span>
        <span className="tabular-nums text-ink-3"><span className={share >= 0.9 ? "text-bad-ink" : "text-ink"}>{write(picked?.value ?? used)}</span> of {write(max)}</span>
      </div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={used} aria-valuetext={`${write(used)} of ${write(max)}. ${parts.map((p) => `${p.name} ${write(p.value)}`).join(", ")}`} className="flex h-2 gap-0.5 overflow-hidden rounded-full">
        {parts.map((p, i) => <span key={p.name} onPointerEnter={() => setOn(p.name)} onPointerLeave={() => setOn(null)} className={cn("chart-mark rounded-[2px]", on && on !== p.name && "opacity-30")} style={{ width: `${(p.value / Math.max(max, used)) * 100}%`, background: `var(--color-c${p.hue ?? (i % 6) + 1})` }} />)}
        <span className="min-w-0 flex-1 rounded-[2px] bg-track" />
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 type-small text-ink-2">
        {parts.map((p, i) => (
          <li key={p.name} onPointerEnter={() => setOn(p.name)} onPointerLeave={() => setOn(null)} className={cn("flex cursor-default items-center gap-1.5 transition-opacity duration-150", on && on !== p.name && "opacity-45")}>
            <span aria-hidden className="size-2 rounded-full" style={{ background: `var(--color-c${p.hue ?? (i % 6) + 1})` }} />
            {p.name}
          </li>
        ))}
        {note && <li className="ml-auto text-ink-3">{note}</li>}
      </ul>
    </div>
  );
}

/* ---------- Plans ---------- what it costs, side by side. Prices roll when you switch between monthly and yearly. The
 * cells share one line, like panels do. */
export type Plan = { value: string; name: string; body: string; month: number; year: number; features: string[]; badge?: string; action?: string };

export function Plans({ plans, current, onPick, currency = "USD", saving }: { plans: Plan[]; current?: string; onPick: (value: string, per: "month" | "year") => void; currency?: string; saving?: string }) {
  const [per, setPer] = useState<"month" | "year">("year");
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 });
  return (
    <div className="@container">
      <div className="mb-4 flex items-center gap-3">
        <SegmentedTabs label="How to pay" value={per} onChange={setPer} options={[{ value: "month", label: "Monthly" }, { value: "year", label: "Yearly" }]} />
        {saving && <span className={cn("type-control text-good-ink transition-opacity duration-150", per === "month" && "opacity-0")}>{saving}</span>}
      </div>
      <ul className="grid gap-px overflow-hidden rounded-panel border border-line bg-line @2xl:grid-flow-col @2xl:auto-cols-fr">
        {plans.map((p) => {
          const mine = p.value === current;
          return (
            <li key={p.value} className={cn("flex flex-col p-5", p.badge ? "bg-raised" : "bg-canvas")}>
              <p className="flex items-center gap-2 type-title text-ink-strong">{p.name}{p.badge && <Badge tone="fair">{p.badge}</Badge>}</p>
              <p className="mt-1 type-text text-ink-3">{p.body}</p>
              <p className="mt-5 flex items-baseline gap-1.5"><RollingNumber value={money.format(p[per])} className="type-page text-ink-strong" /><span className="type-control text-ink-3">a month</span></p>
              <Button size="lg" variant={p.badge && !mine ? "primary" : "outline"} disabled={mine} onClick={() => onPick(p.value, per)} className="mt-5 w-full">{mine ? "Your plan" : (p.action ?? `Choose ${p.name}`)}</Button>
              <ul className="mt-5 grid gap-2.5 type-control text-ink-2">
                {p.features.map((f) => <li key={f} className="flex gap-2"><Check aria-hidden className="mt-px size-3.5 shrink-0 text-ink-3" strokeWidth={2} />{f}</li>)}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
