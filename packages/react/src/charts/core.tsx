"use client";

import { ChartColumn, Table2, TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconButton } from "../button.tsx";
import { cn } from "../cn.ts";
import { Panel } from "../data.tsx";
import { ScrollArea } from "../scroll-area.tsx";

/** Plain options instead of a function, so a server page can pass it. */
export type NumberStyle = Intl.NumberFormatOptions;

export function useFormat(style: NumberStyle = {}) {
  // The minimum is spelled out because Node and Chrome disagree on it for currencies ("$250.0K" and "$250K").
  const full = new Intl.NumberFormat("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0, ...style });
  const short = new Intl.NumberFormat("en-US", { ...style, notation: "compact", minimumFractionDigits: 0, maximumFractionDigits: 1 });
  return { full: (n: number) => full.format(n), short: (n: number) => (Math.abs(n) < 10000 ? full.format(n) : short.format(n)) };
}

/* Series colours, in their fixed order. Give an entity the same slot everywhere; never colour by rank. */
export type Slot = 1 | 2 | 3 | 4 | 5 | 6;
export const slot = (i: number) => ((i % 6) + 1) as Slot;
export const fill = (s: Slot) => `var(--color-c${s})`;
export const onFill = (s: Slot) => `var(--color-on-c${s})`;

/** Round axis steps that cover `max`. */
export function ticks(max: number, count = 5) {
  const raw = (max || 1) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = ([1, 2, 2.5, 5, 10].find((m) => m * mag >= raw) ?? 10) * mag;
  return Array.from({ length: Math.ceil(max / step - 1e-9) + 1 }, (_, i) => i * step);
}

/** The same, for values that go below zero. */
export function ticksBetween(min: number, max: number, count = 5) {
  const step = ticks(max - min, count)[1];
  const from = Math.floor(min / step + 1e-9);
  const to = Math.ceil(max / step - 1e-9);
  return Array.from({ length: to - from + 1 }, (_, i) => (from + i) * step);
}

/** For marks: when the numbers change (another period, a filter) they travel to their new size, so you can see what
 * grew. They do not draw themselves on page load: a page with charts is opened too often for that. */
export const GROW = "chart-mark";

export function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

/* ---------- Plot frame ---------- value axis on the left, dotted guides, marks on top */
export function Plot({ steps, format, height = 220, labels, active, children }: { steps: number[]; format: (n: number) => string; height?: number; labels: string[]; active?: number | null; children: ReactNode }) {
  const base = steps[0];
  const at = (s: number) => `${((s - base) / (steps[steps.length - 1] - base)) * 100}%`;
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 pt-2">
      <div aria-hidden className="relative type-axis tabular-nums text-ink-3" style={{ height }}>
        {/* Keeps the column as wide as its longest label. */}
        <span className="invisible block h-0 overflow-hidden">{steps.map((s) => <span key={s} className="block">{format(s)}</span>)}</span>
        {steps.map((s) => <span key={s} className="absolute right-0 translate-y-1/2" style={{ bottom: at(s) }}>{format(s)}</span>)}
      </div>
      <div className="relative" style={{ height }}>
        {steps.map((s) => <span key={s} aria-hidden className={cn("absolute inset-x-0 border-t", s === 0 ? "border-line-strong" : "border-dotted border-line-strong")} style={{ bottom: at(s) }} />)}
        <div className="absolute inset-0 flex">{children}</div>
      </div>
      <span />
      <div aria-hidden className="flex pt-2 type-axis">
        {labels.map((l, i) => <span key={l} className={cn("min-w-0 flex-1 truncate text-center transition-colors", active === i ? "text-ink" : "text-ink-3")}>{l}</span>)}
      </div>
    </div>
  );
}

/** One column of a Plot: it takes hover and focus, and holds its tooltip on the side with room. */
export function Col({ i, n, label, active, setActive, tip, className, children }: { i: number; n: number; label: string; active: number | null; setActive: (i: number | null) => void; tip: { title: string; rows: TipRow[] }; className?: string; children: ReactNode }) {
  return (
    <div tabIndex={0} role="img" aria-label={label} onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className={cn("focus-ring relative flex h-full min-w-0 flex-1 justify-center rounded-chip px-1.5", className)}>
      <div className={cn("relative flex h-full w-full justify-center transition-opacity duration-150", active !== null && active !== i && "opacity-45")}>{children}</div>
      {active === i && <Tip {...tip} className={cn("top-0", i < n / 2 ? "left-full" : "right-full")} />}
    </div>
  );
}

/* ---------- Tooltip ---------- values lead, names follow */
export type TipRow = { name: string; value: string; slot?: Slot };

export function Tip({ title, rows, className, style }: { title: string; rows: TipRow[]; className?: string; style?: React.CSSProperties }) {
  return (
    <div role="status" style={style} className={cn("pointer-events-none absolute z-20 w-max min-w-28 animate-fade rounded-control bg-pop px-2.5 py-2 text-left shadow-pop", className)}>
      <p className="type-axis text-ink-3">{title}</p>
      {rows.map((r) => (
        <p key={r.name} className="mt-1 flex items-center gap-1.5 type-small text-ink-2">
          {r.slot && <span aria-hidden className="h-0.5 w-2 rounded-full" style={{ background: fill(r.slot) }} />}
          <span className="tabular-nums text-ink">{r.value}</span>
          {r.name}
        </p>
      ))}
    </div>
  );
}

export function Legend({ items, className }: { items: { name: string; slot: Slot; value?: string }[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-1.5 type-small text-ink-2", className)}>
      {items.map((i) => (
        <li key={i.name} className="flex items-center gap-1.5">
          <span aria-hidden className="size-2 rounded-full" style={{ background: fill(i.slot) }} />
          {i.name}
          {i.value && <span className="text-ink">{i.value}</span>}
        </li>
      ))}
    </ul>
  );
}

/* ---------- Chart panel ----------
 * Every chart sits in one. `table` is the same numbers as text, for anyone who cannot use the
 * picture, and for copying exact values. Leave it out only when the chart already prints every value. */
export type ChartTable = { head: string[]; rows: (string | number)[][] };

export function ChartPanel({ title, icon, figure, figureNote, change, table, actions, className, children }: { title: string; actions?: ReactNode; icon?: ReactNode; figure?: string; figureNote?: string; change?: { value: number; note: string; goodWhen?: "up" | "down" }; table?: ChartTable; className?: string; children: ReactNode }) {
  const [asTable, setAsTable] = useState(false);
  const up = (change?.value ?? 0) >= 0;
  const good = up === ((change?.goodWhen ?? "up") === "up");
  const Trend = up ? TrendingUp : TrendingDown;
  return (
    <Panel title={title} icon={icon} className={className} action={(actions || table) && <span className="flex items-center gap-1.5">{actions}{table && <IconButton icon={asTable ? ChartColumn : Table2} label={asTable ? `Show ${title} as a chart` : `Show ${title} as a table`} onClick={() => setAsTable((v) => !v)} className="-mr-1" />}</span>}>
      {/* The chart keeps its place while the table covers it, so the page does not jump. */}
      <div className="relative flex flex-1 flex-col">
        <div className={cn("flex flex-1 flex-col", asTable && "invisible")}>
          {figure && <p className="-mt-2 type-figure text-ink-strong">{figure}{figureNote && <span className="ml-2 type-control tracking-normal text-ink-3">{figureNote}</span>}</p>}
          {change && (
            <p className="mb-3 flex items-center gap-1 type-small text-ink-3">
              <span className={cn("flex items-center gap-1", good ? "text-good-ink" : "text-bad-ink")}>
                <Trend aria-hidden className="size-3.5" strokeWidth={1.75} />
                {Math.abs(change.value)}%<span className="sr-only">{up ? " up" : " down"}</span>
              </span>
              {change.note}
            </p>
          )}
          <div className="flex flex-1 flex-col justify-end">{children}</div>
        </div>
        {asTable && table && (
          <ScrollArea role="region" aria-label={`${title} as a table`} tabIndex={0} className="absolute inset-x-0 -top-2 bottom-0" view="focus-ring" start="calc(var(--spacing) * 7)">
            <table className="w-full border-separate border-spacing-0 type-small whitespace-nowrap">
              <thead>
                <tr>{table.head.map((h, i) => <th key={h} scope="col" className={cn("sticky top-0 h-7 border-b border-line bg-raised font-medium text-ink-3", i ? "pl-3 text-right" : "text-left")}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {table.rows.map((r) => (
                  <tr key={r[0]}>{r.map((c, i) => <td key={i} className={cn("h-7 border-b border-line text-ink", i > 0 && "pl-3 text-right tabular-nums")}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </ScrollArea>
        )}
      </div>
    </Panel>
  );
}
