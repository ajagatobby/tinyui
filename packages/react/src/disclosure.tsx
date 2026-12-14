"use client";

import { Accordion as RAccordion, Tabs as RTabs } from "radix-ui";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Ellipsis, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useId, useState, type ElementType, type ReactNode } from "react";
import { IconButton } from "./button.tsx";
import { cn } from "./cn.ts";
import { MOVE } from "./motion.tsx";

/* ---------- Accordion ---------- `boxed` puts it in its own outline; without it, it sits on the panel's lines */
export type AccordionItem = { value: string; title: string; meta?: ReactNode; icon?: ReactNode; content: ReactNode; disabled?: boolean };

export function Accordion({ items, multiple, boxed, defaultOpen = [], className }: { items: AccordionItem[]; multiple?: boolean; boxed?: boolean; defaultOpen?: string[]; className?: string }) {
  const rows = items.map((i) => (
    <RAccordion.Item key={i.value} value={i.value} disabled={i.disabled} className="border-b border-line last:border-0">
      <RAccordion.Header>
        <RAccordion.Trigger className={cn("group focus-ring-in flex min-h-11 w-full items-center gap-2.5 py-2 text-left type-control text-ink transition-colors disabled:opacity-45", boxed ? "px-3 hover:bg-hover" : "rounded-control")}>
          {i.icon}
          <span className="min-w-0 flex-1">{i.title}</span>
          {i.meta && <span className="text-ink-3">{i.meta}</span>}
          <ChevronDown aria-hidden className="size-4 shrink-0 text-ink-3 transition-transform duration-200 ease-ui group-hover:text-ink group-data-[state=open]:rotate-180" strokeWidth={1.75} />
        </RAccordion.Trigger>
      </RAccordion.Header>
      {/* A transition, not keyframes: click again halfway and it turns around. That needs the content to stay mounted,
          and `invisible` keeps it out of the tab order while closed. It sits one level in, because Radix turns
          transitions off on its own element while it measures. */}
      <RAccordion.Content forceMount className="group/body">
        <div className="invisible grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,visibility] duration-200 ease-ui group-data-[state=open]/body:visible group-data-[state=open]/body:grid-rows-[1fr] group-data-[state=open]/body:opacity-100">
          <div className="min-h-0 overflow-hidden">
            <div className={cn("pb-4 type-text text-ink-2", boxed && "px-3 pt-1")}>{i.content}</div>
          </div>
        </div>
      </RAccordion.Content>
    </RAccordion.Item>
  ));
  const box = cn(boxed && "overflow-hidden rounded-panel border border-line", className);
  return multiple ? <RAccordion.Root type="multiple" defaultValue={defaultOpen} className={box}>{rows}</RAccordion.Root> : <RAccordion.Root type="single" collapsible defaultValue={defaultOpen[0]} className={box}>{rows}</RAccordion.Root>;
}

/* ---------- Page tabs ---------- sections of one record, on the panel's line. To switch a view, use SegmentedTabs. */
export function Tabs({ items, value, onChange, defaultValue, label, className }: { items: { value: string; label: string; icon?: LucideIcon; count?: number; content: ReactNode }[]; value?: string; onChange?: (value: string) => void; defaultValue?: string; label: string; className?: string }) {
  const line = useId();
  const [own, setOwn] = useState(defaultValue ?? items[0]?.value);
  const now = value ?? own;
  return (
    <RTabs.Root value={now} onValueChange={(v) => { setOwn(v); onChange?.(v); }} className={className}>
      <RTabs.List aria-label={label} className="flex gap-4 overflow-x-auto border-b border-line [scrollbar-width:none]">
        {items.map((i) => (
          <RTabs.Trigger key={i.value} value={i.value} className="focus-ring-in relative flex h-10 shrink-0 items-center gap-1.5 type-control text-ink-3 transition-colors hover:text-ink data-[state=active]:text-ink">
            {i.icon && <i.icon aria-hidden className="size-4" strokeWidth={1.75} />}
            {i.label}
            {i.count !== undefined && <span className="rounded-chip bg-field px-1.5 py-0.5 type-axis tabular-nums text-ink-3">{i.count}</span>}
            {now === i.value && <motion.span aria-hidden layoutId={line} layoutDependency={now} transition={MOVE} style={{ borderRadius: 2 }} className="absolute inset-x-0 bottom-0 h-0.5 bg-ink-strong" />}
          </RTabs.Trigger>
        ))}
      </RTabs.List>
      {items.map((i) => <RTabs.Content key={i.value} value={i.value} className="focus-ring pt-4">{i.content}</RTabs.Content>)}
    </RTabs.Root>
  );
}

/* ---------- Steps ---------- where you are in a fixed sequence. `current` counts from 0. */
export function Steps({ items, current, label }: { items: { title: string; body?: string }[]; current: number; label: string }) {
  return (
    <ol aria-label={label} className="flex gap-2 max-sm:flex-col">
      {items.map((s, i) => {
        const done = i < current;
        const now = i === current;
        return (
          <li key={s.title} aria-current={now ? "step" : undefined} className="flex-1">
            <span aria-hidden className="mb-2.5 block h-1 overflow-hidden rounded-full bg-track"><span className={cn("block h-full origin-left rounded-full bg-ink-strong transition-[scale] duration-300 ease-move", done || now ? "scale-x-100" : "scale-x-0")} /></span>
            <span className={cn("flex items-center gap-1.5 type-control", now ? "text-ink-strong" : done ? "text-ink" : "text-ink-3")}>
              {s.title}
              {done && <Check role="img" aria-label="Done" className="size-3.5 text-good-ink" strokeWidth={2} />}
            </span>
            {s.body && <span className="mt-0.5 block type-text leading-4.5! text-ink-3">{s.body}</span>}
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- Breadcrumb ---------- the last item is the page you are on */
export function Breadcrumb({ items, as: As = "a" }: { items: { label: string; href?: string }[]; as?: ElementType }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1 type-control">
        {items.map((i, n) => {
          const last = n === items.length - 1;
          return (
            <li key={i.label} className="flex min-w-0 items-center gap-1">
              {i.href && !last ? <As href={i.href} className="focus-ring truncate rounded-chip px-1 py-0.5 text-ink-3 transition-colors hover:bg-hover hover:text-ink">{i.label}</As> : <span aria-current={last ? "page" : undefined} className={cn("truncate px-1", last ? "text-ink" : "text-ink-3")}>{i.label}</span>}
              {!last && <ChevronRight aria-hidden className="size-3 shrink-0 text-ink-4" strokeWidth={2} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ---------- Pagination ---------- pages count from 1 */
export function Pagination({ page, pages, onChange, summary }: { page: number; pages: number; onChange: (page: number) => void; summary?: string }) {
  // First, last, and the pages around this one; null is a gap.
  const near = [...new Set([1, page - 1, page, page + 1, pages])].filter((p) => p >= 1 && p <= pages);
  const list = near.flatMap((p, i) => {
    const gap = i ? p - near[i - 1] : 1;
    return gap === 2 ? [p - 1, p] : gap > 2 ? [null, p] : [p];
  });
  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      {summary && <span className="type-control tabular-nums text-ink-3">{summary}</span>}
      <span className="flex items-center gap-0.5">
        <IconButton icon={ChevronLeft} label="Previous page" disabled={page <= 1} onClick={() => onChange(page - 1)} />
        {list.map((p, i) =>
          p === null ? (
            <Ellipsis key={`gap-${i}`} aria-hidden className="mx-1.5 size-4 text-ink-4" />
          ) : (
            <button key={p} type="button" aria-label={`Page ${p}`} aria-current={p === page ? "page" : undefined} onClick={() => onChange(p)} className={cn("focus-ring h-7 min-w-7 rounded-control px-1.5 type-control tabular-nums transition-colors", p === page ? "bg-selected text-ink" : "text-ink-3 hover:bg-hover hover:text-ink")}>{p}</button>
          ),
        )}
        <IconButton icon={ChevronRight} label="Next page" disabled={page >= pages} onClick={() => onChange(page + 1)} />
      </span>
    </nav>
  );
}
