"use client";

import { useId, useState, type CSSProperties } from "react";
import { cn } from "../cn.ts";
import { Tip, fill, slot, useFormat, useWidth, type NumberStyle, type Slot } from "./core.tsx";

/* ---------- Flow ---------- where a total comes from and where it ends up. Bands are as thick as their value.
 * `live` sends a soft wave of colour through each band, for something that is happening right now. */
export type FlowNode = { id: string; name: string; column: number; slot?: Slot };
export type FlowLink = { from: string; to: string; value: number };

const NODE = 8;
const GAP = 14;

export function Flow({ nodes, links, style, height = 300, live }: { nodes: FlowNode[]; links: FlowLink[]; style?: NumberStyle; height?: number; live?: boolean }) {
  const [ref, width] = useWidth<HTMLDivElement>();
  const [at, setAt] = useState<number | null>(null);
  const id = useId();
  const f = useFormat(style);
  const sum = (l: FlowLink[]) => l.reduce((a, x) => a + x.value, 0);
  const value = (id: string) => Math.max(sum(links.filter((l) => l.to === id)), sum(links.filter((l) => l.from === id)));
  const columns = Array.from({ length: Math.max(...nodes.map((n) => n.column)) + 1 }, (_, c) => nodes.filter((n) => n.column === c));
  const scale = Math.min(...columns.map((c) => (height - GAP * (c.length - 1)) / c.reduce((a, n) => a + value(n.id), 0)));
  const last = columns.length - 1;

  const place = new Map<string, { x: number; y: number; h: number; color: string }>();
  columns.forEach((col, c) => {
    let y = (height - col.reduce((a, n) => a + value(n.id) * scale, 0) - GAP * (col.length - 1)) / 2;
    for (const n of col) {
      const h = value(n.id) * scale;
      place.set(n.id, { x: last ? (c / last) * (width - NODE) : 0, y, h, color: fill(n.slot ?? slot(nodes.indexOf(n))) });
      y += h + GAP;
    }
  });
  // Bands leave and arrive in the order of the nodes at the other end, so they cross as little as possible.
  const offset = (l: FlowLink, side: "from" | "to") => {
    const other = side === "from" ? "to" : "from";
    const before = links.filter((x) => x[side] === l[side] && place.get(x[other])!.y < place.get(l[other])!.y);
    return place.get(l[side])!.y + sum(before) * scale;
  };
  const band = (l: FlowLink) => {
    const [a, b] = [place.get(l.from)!, place.get(l.to)!];
    const [x0, x1, y0, y1, h] = [a.x + NODE + 2, b.x - 2, offset(l, "from"), offset(l, "to"), Math.max(1, l.value * scale)];
    const mid = (x0 + x1) / 2;
    return `M${x0} ${y0}C${mid} ${y0} ${mid} ${y1} ${x1} ${y1}V${y1 + h}C${mid} ${y1 + h} ${mid} ${y0 + h} ${x0} ${y0 + h}Z`;
  };
  const name = (id: string) => nodes.find((n) => n.id === id)!.name;

  return (
    <div ref={ref} className="relative" style={{ height }}>
      {width > 0 && (
        <>
          <svg width={width} height={height} className="block overflow-visible">
            {live && links.map((l, i) => {
              const a = place.get(l.from)!;
              const [x0, x1] = [a.x + NODE + 2, place.get(l.to)!.x - 2];
              const long = (x1 - x0) * 0.7;
              // Each band keeps its own time, so they never move in step.
              const seconds = 3.4 + ((i * 0.618034) % 1) * 1.4;
              return (
                <g key={`${l.from}-${l.to}`} aria-hidden clipPath={`url(#${id}-${i})`} className={cn("pointer-events-none transition-opacity duration-150 motion-reduce:hidden", at !== null && at !== i && "opacity-0")}>
                  <clipPath id={`${id}-${i}`}><path d={band(l)} /></clipPath>
                  <linearGradient id={`${id}-${i}-wave`}><stop stopColor={a.color} stopOpacity={0} /><stop offset="0.7" stopColor={a.color} stopOpacity={0.42} /><stop offset="1" stopColor={a.color} stopOpacity={0} /></linearGradient>
                  <rect x={x0 - long} y={0} width={long} height={height} fill={`url(#${id}-${i}-wave)`} className="animate-travel" style={{ "--travel": `${x1 - x0 + long}px`, animationDuration: `${seconds}s`, animationDelay: `${-((i * 0.56984 + 0.45) % 1) * seconds}s` } as CSSProperties} />
                </g>
              );
            })}
            {links.map((l, i) => {
              return (
                <path
                  key={`${l.from}-${l.to}`}
                  tabIndex={0}
                  role="img"
                  aria-label={`${name(l.from)} to ${name(l.to)}: ${f.full(l.value)}`}
                  onPointerEnter={() => setAt(i)}
                  onPointerLeave={() => setAt(null)}
                  onFocus={() => setAt(i)}
                  onBlur={() => setAt(null)}
                  d={band(l)}
                  fill={place.get(l.from)!.color}
                  className={cn("outline-none transition-[fill-opacity] duration-150", at === null ? "[fill-opacity:0.26]" : at === i ? "[fill-opacity:0.6]" : "[fill-opacity:0.1]")}
                />
              );
            })}
            {nodes.map((n) => {
              const p = place.get(n.id)!;
              return <rect key={n.id} aria-hidden x={p.x} y={p.y} width={NODE} height={Math.max(2, p.h)} rx={3} fill={p.color} />;
            })}
          </svg>
          {nodes.map((n) => {
            const p = place.get(n.id)!;
            const end = n.column === last;
            return (
              <p key={n.id} className="pointer-events-none absolute -translate-y-1/2 type-small whitespace-nowrap text-ink" style={{ top: p.y + p.h / 2, ...(end ? { right: NODE + 8 } : { left: p.x + NODE + 8 }) }}>
                {n.name} <span className="tabular-nums text-ink-2">{f.short(value(n.id))}</span>
              </p>
            );
          })}
          {at !== null && (() => {
            const l = links[at];
            const [a, b] = [place.get(l.from)!, place.get(l.to)!];
            return <Tip title={`${name(l.from)} to ${name(l.to)}`} rows={[{ name: `${Math.round((l.value / value(l.from)) * 100)}% of ${name(l.from)}`, value: f.full(l.value) }]} className="-translate-x-1/2 -translate-y-full" style={{ left: (a.x + b.x) / 2, top: (offset(l, "from") + offset(l, "to")) / 2 }} />;
          })()}
        </>
      )}
    </div>
  );
}
