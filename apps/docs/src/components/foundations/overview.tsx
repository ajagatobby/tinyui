"use client";

import { Bell, Check, Plus, Search } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SUBJECTS } from "./tokens";

const PICTURE: Record<string, ReactNode> = {
  colour: <div className="grid gap-2">{[["ink-strong", "ink", "ink-3", "ink-4", "line-strong", "field"], ["c1", "c2", "c3", "c4", "c5", "c6"]].map((row) => <div key={row[0]} className="flex gap-2">{row.map((c) => <span key={c} className="size-5 rounded-chip" style={{ background: `var(--color-${c})` }} />)}</div>)}</div>,
  type: <p className="flex items-baseline gap-3 text-ink-strong"><span className="type-lead text-[44px]! leading-none!">Aa</span><span className="type-page">Aa</span><span className="type-control">Aa</span><span className="type-small text-ink-3">Aa</span></p>,
  spacing: <div className="flex items-end gap-2">{[1, 2, 3, 4, 6, 8].map((n) => <span key={n} className="h-9 rounded-[2px] bg-accent/30" style={{ width: `calc(var(--spacing) * ${n})` }} />)}</div>,
  corners: <div className="flex gap-3">{["rounded-chip", "rounded-panel", "rounded-dialog"].map((c) => <span key={c} className="size-10 overflow-hidden"><span className={`block size-20 border-2 border-ink-strong ${c}`} /></span>)}</div>,
  shadows: <div className="grid w-30 gap-0.5 rounded-panel bg-pop p-1 shadow-pop">{["w-14", "w-10", "w-16"].map((w, i) => <span key={w} className={`flex h-5 items-center rounded-inner px-2 ${i ? "" : "bg-selected"}`}><span className={`h-1 rounded-full bg-tick ${w}`} /></span>)}</div>,
  motion: <svg viewBox="-3 -3 70 46" className="h-13" fill="none"><path d="M0 40H64" stroke="var(--color-line-strong)" /><path d="M0 40C14 0 23 0 64 0" stroke="var(--color-ink-strong)" strokeWidth={2} strokeLinecap="round" /><circle cx={21} cy={10.5} r={4} fill="var(--color-accent)" stroke="var(--color-raised)" strokeWidth={2} /></svg>,
  icons: <div className="flex items-center gap-4 text-ink">{[Search, Plus, Bell, Check].map((Icon, i) => <Icon key={i} className="size-5" strokeWidth={1.75} />)}</div>,
  focus: <span className="rounded-control bg-solid px-3 py-2 type-control text-on-ink outline-2 outline-offset-2 outline-accent">Book this class</span>,
  layers: <div className="relative h-16 w-24">{[0, 1, 2].map((i) => <span key={i} className="absolute h-10 w-16 rounded-control border border-line-strong bg-raised last:border-accent last:bg-picked" style={{ left: i * 14, top: i * 11 }} />)}</div>,
};

/** One box per subject, in the hairline grid that the components have too. */
export const Overview = () => (
  <ul className="grid overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
    {SUBJECTS.map((s) => (
      <li key={s.slug} className="group/tile relative -mr-px flex h-48 flex-col border-r border-b border-line last:sm:max-lg:col-span-2">
        <div inert className="grid flex-1 place-items-center">{PICTURE[s.slug]}</div>
        <Link href={`/foundations/${s.slug}`} className="focus-ring-in flex h-11 items-center justify-between px-4 type-control text-ink-3 transition-colors group-hover/tile:text-ink after:absolute after:inset-0">
          {s.name}
          <span className="type-small tabular-nums">{s.count}</span>
        </Link>
      </li>
    ))}
  </ul>
);
