"use client";

import { ChevronLeft, ChevronRight, Plus, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { Children, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { IconButton } from "./button.tsx";
import { cn } from "./cn.ts";
import { Checkbox } from "./controls.tsx";
import { ENTER, MOVE, Reveal } from "./motion.tsx";

/* ---------- Task list ---------- a short list to get through. A line is drawn through what is done, and it sinks below
 * what is left. */
export type Task = { id: string; label: string; done?: boolean; note?: ReactNode };

export function TaskList({ tasks, onToggle, onAdd, label }: { tasks: Task[]; onToggle: (id: string, done: boolean) => void; onAdd?: (label: string) => void; label: string }) {
  const id = useId();
  const [draft, setDraft] = useState("");
  const order = [...tasks.filter((t) => !t.done), ...tasks.filter((t) => t.done)];
  return (
    <div>
      <ul aria-label={label}>
        {order.map((t) => (
          // It waits for the line to be drawn before it goes.
          <motion.li key={t.id} layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ ...ENTER, layout: { ...MOVE, duration: 0.4, delay: t.done ? 0.22 : 0 } }} className="flex min-h-9 items-center gap-2.5 bg-inherit py-1.5 type-control">
            <Checkbox id={`${id}-${t.id}`} checked={!!t.done} onCheckedChange={(v) => onToggle(t.id, v === true)} />
            <label htmlFor={`${id}-${t.id}`} className={cn("min-w-0 flex-1 cursor-pointer transition-colors duration-200", t.done ? "text-ink-3" : "text-ink")}>
              <span className="bg-linear-to-r from-current to-current bg-no-repeat transition-[background-size] duration-200 ease-ui [background-position:0_55%]" style={{ backgroundSize: t.done ? "100% 1px" : "0% 1px" }}>{t.label}</span>
            </label>
            {t.note && <span className="shrink-0 text-ink-3">{t.note}</span>}
          </motion.li>
        ))}
      </ul>
      {onAdd && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (draft.trim()) onAdd(draft.trim());
            setDraft("");
          }}
          className="flex h-9 items-center gap-2.5 border-t border-line type-control text-ink-3 focus-within:text-ink"
        >
          <Plus aria-hidden className="size-3.5 shrink-0" strokeWidth={1.75} />
          <input aria-label="Add a task" placeholder="Add a task" value={draft} onChange={(e) => setDraft(e.target.value)} className="h-full min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-ink-3" />
        </form>
      )}
    </div>
  );
}

/* ---------- Tree view ---------- things inside things, as deep as they go: folders, categories. For the pages of an app
 * use SidebarTree. The arrow keys move through it, left and right close and open. */
export type TreeNode = { id: string; label: string; icon?: LucideIcon; trailing?: ReactNode; children?: TreeNode[] };

export function TreeView({ nodes, label, value, onChange, defaultOpen = [] }: { nodes: TreeNode[]; label: string; value?: string; onChange?: (id: string) => void; defaultOpen?: string[] }) {
  const root = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(() => new Set(defaultOpen));
  const [at, setAt] = useState(value ?? nodes[0]?.id); // the one row Tab stops at
  const toggle = (id: string, to = !open.has(id)) => setOpen((o) => new Set(to ? [...o, id] : [...o].filter((v) => v !== id)));

  type Row = { node: TreeNode; parent?: string };
  const rows = (list: TreeNode[], parent?: string): Row[] => list.flatMap((node) => [{ node, parent }, ...(node.children && open.has(node.id) ? rows(node.children, node.id) : [])]);
  const visible = rows(nodes);
  // A row that was folded away cannot be where Tab stops.
  const stop = visible.some((r) => r.node.id === at) ? at : visible[0]?.node.id;

  const go = (id?: string) => {
    if (!id) return;
    setAt(id);
    root.current?.querySelector<HTMLElement>(`[data-row="${CSS.escape(id)}"]`)?.focus();
  };
  const key = (e: KeyboardEvent, { node, parent }: Row) => {
    const i = visible.findIndex((r) => r.node.id === node.id);
    const isOpen = open.has(node.id);
    const act: Record<string, () => void> = {
      ArrowDown: () => go(visible[i + 1]?.node.id),
      ArrowUp: () => go(visible[i - 1]?.node.id),
      Home: () => go(visible[0].node.id),
      End: () => go(visible[visible.length - 1].node.id),
      ArrowRight: () => node.children && (isOpen ? go(node.children[0]?.id) : toggle(node.id, true)),
      ArrowLeft: () => (node.children && isOpen ? toggle(node.id, false) : go(parent)),
    };
    if (!act[e.key]) return;
    e.preventDefault();
    act[e.key]();
  };
  const draw = (list: TreeNode[], depth: number, parent?: string) =>
    list.map((node) => {
      const isOpen = open.has(node.id);
      const Icon = node.icon;
      return (
        <li key={node.id} role="none">
          <button
            type="button"
            role="treeitem"
            data-row={node.id}
            tabIndex={stop === node.id ? 0 : -1}
            aria-level={depth + 1}
            aria-expanded={node.children ? isOpen : undefined}
            aria-selected={value === node.id}
            onFocus={() => setAt(node.id)}
            onClick={() => {
              if (node.children) toggle(node.id);
              else onChange?.(node.id);
            }}
            onKeyDown={(e) => key(e, { node, parent })}
            style={{ paddingLeft: `calc(var(--spacing) * ${2 + depth * 5})` }}
            className={cn("focus-ring-in relative flex h-7 w-full items-center gap-1.5 rounded-control pr-2 text-left type-control hover:bg-hover", value === node.id ? "bg-selected text-ink" : "text-ink-2")}
          >
            {/* One line per open folder above this row. */}
            {Array.from({ length: depth }, (_, d) => <span key={d} aria-hidden className="absolute inset-y-0 w-px bg-line-strong" style={{ left: `calc(var(--spacing) * ${4 + d * 5} - 0.5px)` }} />)}
            <ChevronRight aria-hidden className={cn("size-4 shrink-0 p-px text-ink-3 transition-[rotate] duration-150 ease-ui", isOpen && "rotate-90", !node.children && "invisible")} strokeWidth={2} />
            {Icon && <Icon aria-hidden className="size-4 shrink-0 text-ink-3" strokeWidth={1.75} />}
            <span className="truncate">{node.label}</span>
            {node.trailing && <span className="ml-auto shrink-0 pl-3 type-small tabular-nums text-ink-3">{node.trailing}</span>}
          </button>
          {node.children && <Reveal open={isOpen}><ul role="group">{draw(node.children, depth + 1, node.id)}</ul></Reveal>}
        </li>
      );
    });
  return <ul ref={root} role="tree" aria-label={label}>{draw(nodes, 0)}</ul>;
}

/* ---------- Carousel ---------- a row of things that are too many to show at once. It is a normal scrolling row that
 * stops at each one, so a finger, a trackpad and the arrow keys all work. */
export function Carousel({ label, width = "100%", className, children }: { label: string; width?: string; className?: string; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [end, setEnd] = useState(false);
  const items = Children.toArray(children);
  const go = (i: number) => {
    const el = row.current?.children[Math.min(items.length - 1, Math.max(0, i))] as HTMLElement | undefined;
    if (el) row.current!.scrollTo({ left: el.offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const look = () => {
    const el = row.current!;
    const each = [...el.children] as HTMLElement[];
    const last = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setEnd(last);
    // At the end the last one counts, also when it never reaches the left edge.
    setAt(last ? each.length - 1 : each.reduce((best, c, i) => (Math.abs(c.offsetLeft - el.scrollLeft) < Math.abs(each[best].offsetLeft - el.scrollLeft) ? i : best), 0));
  };
  return (
    <section aria-roledescription="carousel" aria-label={label} className={className}>
      <ul ref={row} tabIndex={0} aria-label={label} onScroll={look} className="focus-ring relative flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-panel [scrollbar-width:none]">
        {items.map((c, i) => <li key={i} aria-label={`${i + 1} of ${items.length}`} style={{ width }} className="shrink-0 snap-start">{c}</li>)}
      </ul>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center">
          {items.map((_, i) => (
            <button key={i} type="button" aria-label={`Go to ${i + 1} of ${items.length}`} aria-current={i === at || undefined} onClick={() => go(i)} className="focus-ring group/dot grid h-6 place-items-center rounded-full px-0.75">
              <span className={cn("h-1.5 rounded-full transition-[width,background-color] duration-200 ease-move", i === at ? "w-5 bg-ink-strong" : "w-1.5 bg-tick group-hover/dot:bg-ink-4")} />
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          <IconButton icon={ChevronLeft} label="Previous" variant="soft" disabled={at === 0} onClick={() => go(at - 1)} />
          <IconButton icon={ChevronRight} label="Next" variant="soft" disabled={end || at === items.length - 1} onClick={() => go(at + 1)} />
        </div>
      </div>
    </section>
  );
}
