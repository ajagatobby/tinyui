import { CircleAlert, CircleCheck, Info, TriangleAlert, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "./cn.ts";
import type { Tone } from "./data.tsx";

/* ---------- Callout ---------- something about this page that stays true until it is fixed. For "it worked", use a toast. */
const CALLOUT: Record<Tone, [LucideIcon, string, string]> = {
  neutral: [Info, "bg-field", "text-ink-3"],
  good: [CircleCheck, "bg-good-soft", "text-good-ink"],
  fair: [Info, "bg-fair-soft", "text-fair-ink"],
  warn: [TriangleAlert, "bg-warn-soft", "text-warn-ink"],
  bad: [CircleAlert, "bg-bad-soft", "text-bad-ink"],
};

export function Callout({ tone = "neutral", title, children, action }: { tone?: Tone; title: string; children?: ReactNode; action?: ReactNode }) {
  const [Icon, box, color] = CALLOUT[tone];
  return (
    <div role={tone === "bad" || tone === "warn" ? "alert" : "note"} className={cn("flex items-start gap-2.5 rounded-panel p-3", box)}>
      <Icon aria-hidden className={cn("size-4 shrink-0", color)} strokeWidth={1.75} />
      <div className="min-w-0 flex-1">
        <p className="type-control text-ink-strong">{title}</p>
        {children && <div className="mt-1 type-text leading-4.5! text-ink-2">{children}</div>}
      </div>
      {action && <div className="-my-0.5 shrink-0">{action}</div>}
    </div>
  );
}

/* ---------- Progress ---------- leave `value` out when the length is unknown */
const BAR: Record<Tone, string> = { neutral: "bg-ink-strong", good: "bg-good", fair: "bg-accent", warn: "bg-warn", bad: "bg-bad" };

export function Progress({ value, max = 100, label, detail, tone = "fair", hideLabel }: { value?: number; max?: number; label: string; detail?: string; tone?: Tone; hideLabel?: boolean }) {
  const pct = value === undefined ? undefined : Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div>
      {!hideLabel && (
        <div className="mb-2 flex justify-between gap-4 type-control">
          <span className="truncate text-ink">{label}</span>
          {detail && <span className="shrink-0 tabular-nums text-ink-3">{detail}</span>}
        </div>
      )}
      <div role="progressbar" aria-label={label} aria-valuenow={pct === undefined ? undefined : Math.round(pct)} aria-valuemin={0} aria-valuemax={100} aria-valuetext={detail} className="h-1.5 overflow-hidden rounded-full bg-track">
        <span className={cn("block h-full rounded-full transition-[width] duration-300 ease-move", BAR[tone], pct === undefined && "w-1/3 animate-slide")} style={pct === undefined ? undefined : { width: `${pct}%` }} />
      </div>
    </div>
  );
}

/* ---------- Avatar ---------- a person. For a store or company, use EntityIcon (square). */
const AVATAR = { sm: "size-5 text-[calc(10px+var(--type-plus))]", md: "size-7 text-[calc(11px+var(--type-plus))]", lg: "size-9 text-[calc(13px+var(--type-plus))]" };
const HUES = [1, 2, 3, 4, 5, 6];

export function Avatar({ name, src, size = "md", className }: { name: string; src?: string; size?: keyof typeof AVATAR; className?: string }) {
  const initials = name.split(/\s+/).map((w) => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join("").toUpperCase();
  // The same name always gets the same colour.
  const hue = HUES[[...name].reduce((n, c) => n + c.charCodeAt(0), 0) % HUES.length];
  const box = cn("inline-grid shrink-0 place-items-center rounded-full leading-none font-semibold select-none", AVATAR[size], className);
  if (src) return <img src={src} alt={name} className={cn(box, "object-cover")} />;
  return <span role="img" aria-label={name} className={cn(box, "text-ink-strong")} style={{ background: `color-mix(in oklab, var(--color-c${hue}) 34%, var(--color-raised))` }}>{initials}</span>;
}

export function AvatarGroup({ people, max = 4, size = "md" }: { people: { name: string; src?: string }[]; max?: number; size?: keyof typeof AVATAR }) {
  const rest = people.length - max;
  return (
    // Small ones overlap less, or the initials get cut off.
    <span className={cn("inline-flex items-center", size === "sm" ? "-space-x-0.5" : "-space-x-1.5")}>
      {people.slice(0, max).map((p) => <Avatar key={p.name} {...p} size={size} className="ring-2 ring-raised" />)}
      {rest > 0 && <span role="img" aria-label={`${rest} more`} className={cn("inline-grid place-items-center rounded-full bg-field font-semibold text-ink-2 ring-2 ring-raised", AVATAR[size])}>+{rest}</span>}
    </span>
  );
}

/* ---------- Timeline ---------- what happened to one record, newest first */
export function Timeline({ items }: { items: { id: string; title: ReactNode; time: string; body?: ReactNode; icon?: LucideIcon; tone?: Tone }[] }) {
  return (
    <ol>
      {items.map(({ id, title, time, body, icon: Icon, tone = "neutral" }) => (
        <li key={id} className="group/event relative flex gap-3 pb-5 last:pb-0">
          <span aria-hidden className="absolute top-7 bottom-1 left-3 w-px bg-line-strong group-last/event:hidden" />
          <span aria-hidden className={cn("grid size-6 shrink-0 place-items-center rounded-full", CALLOUT[tone][1], CALLOUT[tone][2])}>{Icon ? <Icon className="size-3.5" strokeWidth={1.75} /> : <span className="size-1.5 rounded-full bg-current" />}</span>
          <div className="min-w-0 flex-1 pt-1">
            <div className="flex justify-between gap-4 type-control">
              <p className="text-ink">{title}</p>
              <span className="shrink-0 text-ink-3">{time}</span>
            </div>
            {body && <div className="mt-1 type-text text-ink-3">{body}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}
