import type { LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn.ts";
import { ScrollArea } from "./scroll-area.tsx";

/* ---------- Badge and status ---------- */
export type Tone = "neutral" | "good" | "fair" | "warn" | "bad";

const SOFT: Record<Tone, string> = { neutral: "bg-ink/6 text-ink-2", good: "bg-good-soft text-good-ink", fair: "bg-fair-soft text-fair-ink", warn: "bg-warn-soft text-warn-ink", bad: "bg-bad-soft text-bad-ink" };
const SOLID: Record<Tone, string> = { neutral: "bg-ink-4", good: "bg-good", fair: "bg-fair", warn: "bg-warn", bad: "bg-bad" };

/** One of the six chart colours, by number. For telling things apart, never for good or bad. */
export type Hue = 1 | 2 | 3 | 4 | 5 | 6;
export const hueText = (hue?: Hue) => (hue ? { color: `color-mix(in oklab, var(--color-c${hue}) 68%, var(--color-ink-strong))` } : undefined);

/** `tone` says how something is doing. `hue` only says which one it is, like the name of a plan. */
export function Badge({ tone = "neutral", hue, children }: { tone?: Tone; hue?: Hue; children: ReactNode }) {
  return <span style={hue && { background: `color-mix(in oklab, var(--color-c${hue}) 16%, transparent)`, color: `color-mix(in oklab, var(--color-c${hue}) 45%, var(--color-ink-strong))` }} className={cn("inline-flex h-5 shrink-0 items-center rounded-chip align-middle px-1.5 type-small whitespace-nowrap", !hue && SOFT[tone])}>{children}</span>;
}

/** A dot and a word. The word carries the meaning, the colour only helps scanning. */
export function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap">
      <span aria-hidden className={cn("size-1.5 rounded-full", SOLID[tone])} />
      {children}
    </span>
  );
}

/* ---------- Score ---------- 11 ticks, 8px tall, 2px apart */
const TICKS = 11;

export function scoreTone(value: number): Tone {
  return value >= 85 ? "good" : value >= 60 ? "fair" : value >= 35 ? "warn" : "bad";
}

export function Score({ value, label = "Score" }: { value: number; label?: string }) {
  const v = Math.min(100, Math.max(0, value));
  const filled = Math.round((v / 100) * TICKS);
  return (
    <span role="img" aria-label={`${label}: ${Math.round(v)} out of 100`} className="inline-flex items-center gap-2.5 align-middle">
      <span className="w-5 tabular-nums">{Math.round(v)}</span>
      <span className="flex gap-0.5">
        {Array.from({ length: TICKS }, (_, i) => (
          <span key={i} className={cn("h-2 w-1.25 rounded-[2px]", i < filled ? SOLID[scoreTone(v)] : "bg-tick")} />
        ))}
      </span>
    </span>
  );
}

/** 16px rounded square: a logo, or the first letter on a colour. */
export function EntityIcon({ name, src, color = "#6b6b6b" }: { name: string; src?: string; color?: string }) {
  if (src) return <img src={src} alt="" className="size-4 shrink-0 rounded-mark object-cover" />;
  return (
    <span aria-hidden style={{ background: color }} className="grid size-4 shrink-0 place-items-center rounded-mark text-[calc(10px+var(--type-plus))] leading-none font-semibold text-white">
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

/* ---------- Table ---------- 40px header, 44px rows, 1px lines both ways */
export function Table({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    // Focusable so a wide table can be scrolled with the keyboard.
    <ScrollArea role="region" aria-label={label} tabIndex={0} className={className} view="focus-ring" start="calc(var(--spacing) * 10)">
      <table className="w-full border-separate border-spacing-0 text-left type-control">{children}</table>
    </ScrollArea>
  );
}

export function Th({ icon: Icon, align, className, children, ...rest }: ComponentProps<"th"> & { icon?: LucideIcon; align?: "left" | "right" }) {
  return (
    <th scope="col" className={cn("sticky top-0 z-10 h-10 border-b border-line bg-raised px-4 font-medium whitespace-nowrap text-ink-3 not-last:border-r", className)} {...rest}>
      <span className={cn("flex items-center gap-2", align === "right" && "justify-end")}>
        {Icon && <Icon aria-hidden className="size-4" strokeWidth={1.75} />}
        {children}
      </span>
    </th>
  );
}

export function Tr({ selected, className, ...rest }: ComponentProps<"tr"> & { selected?: boolean }) {
  return <tr aria-selected={selected} className={cn("group/row hover:bg-hover", selected && "bg-selected", className)} {...rest} />;
}

export function Td({ align, className, ...rest }: ComponentProps<"td"> & { align?: "left" | "right" }) {
  return <td className={cn("h-11 border-b border-line px-4 whitespace-nowrap text-ink not-last:border-r", align === "right" && "text-right tabular-nums", className)} {...rest} />;
}

/** The first cell of a row: icon, name, and a dot when something changed. */
export function NameCell({ icon, unread, children }: { icon?: ReactNode; unread?: boolean; children: ReactNode }) {
  return (
    <span className="flex items-center gap-2.5">
      {icon}
      <span className="truncate">{children}</span>
      {unread && <span role="img" aria-label="Unread" className="ml-auto size-1.5 shrink-0 rounded-full bg-accent" />}
    </span>
  );
}

/* ---------- Details ---------- label on the left, value on the right, hairline between */
export function Details({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-line">
      {items.map((i) => (
        <div key={i.label} className="flex min-h-9 items-center justify-between gap-6 py-2 type-control">
          <dt className="text-ink-3">{i.label}</dt>
          <dd className="text-right text-ink">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- Setting row ---------- title and help on the left, the control on the right */
export function SettingRow({ title, body, children }: { title: string; body?: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-6 border-b border-line py-3 last:border-0">
      <div className="max-w-md">
        <p className="type-control text-ink">{title}</p>
        {body && <p className="mt-0.5 type-text leading-4.5! text-ink-3">{body}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

/* ---------- Panels ----------
 * Panels in a grid share one line instead of being separate cards. */
export function PanelGrid({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("grid gap-px bg-line", className)}>{children}</div>;
}

/** `heading` is its level on the page: h2 right under the page title, h3 inside a section that has its own h2. */
export function Panel({ title, heading: Heading = "h2", icon, action, className, children }: { title?: string; heading?: "h2" | "h3"; icon?: ReactNode; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cn("flex min-w-0 flex-col bg-raised p-4", className)}>
      {title && (
        <header className="mb-4 flex h-7 items-center gap-2">
          {icon}
          <Heading className="truncate type-control text-ink">{title}</Heading>
          {action && <div className="ml-auto">{action}</div>}
        </header>
      )}
      {children}
    </section>
  );
}

/* ---------- Empty and loading ---------- */
export function EmptyState({ icon: Icon, title, body, action }: { icon?: LucideIcon; title: string; body?: string; action?: ReactNode }) {
  return (
    <div className="grid justify-items-center px-6 py-12 text-center">
      {Icon && <Icon aria-hidden className="mb-3 size-5 text-ink-3" strokeWidth={1.5} />}
      <p className="type-control text-ink">{title}</p>
      {body && <p className="mt-1 max-w-72 type-text text-ink-3">{body}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden className={cn("block h-3 animate-loading rounded-chip bg-field", className)} />;
}
