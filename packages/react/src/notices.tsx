"use client";

import { CheckCheck, ChevronRight, Inbox as InboxIcon, X, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { Button, IconButton } from "./button.tsx";
import { cn } from "./cn.ts";
import { SegmentedTabs } from "./controls.tsx";
import { EmptyState, type Tone } from "./data.tsx";
import { EXIT, MotionList, Reveal } from "./motion.tsx";
import { ScrollArea } from "./scroll-area.tsx";

/* ---------- Announcement ---------- one line of news over a page. With `onClose` it can be put away, and the page
 * moves up to close the gap. */
export function Announcement({ badge, children, action, href, onAction, open = true, onClose }: { badge?: ReactNode; children: ReactNode; action?: string; href?: string; onAction?: () => void; open?: boolean; onClose?: () => void }) {
  const go = "focus-ring group/go inline-flex shrink-0 items-center gap-0.5 rounded-chip text-ink-strong";
  const label = <>{action}<ChevronRight aria-hidden className="size-3.5 text-ink-3 transition-[translate] duration-150 ease-ui group-hover/go:translate-x-0.5" strokeWidth={2} /></>;
  return (
    <Reveal open={open}>
      <div role="note" className="flex min-h-10 items-center gap-3 border-b border-line bg-canvas py-1.5 pr-1.5 pl-4 type-control text-ink-2">
        <p className="mx-auto flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          {badge}
          <span className="min-w-0">{children}</span>
          {action && (href ? <a href={href} className={go}>{label}</a> : <button type="button" onClick={onAction} className={go}>{label}</button>)}
        </p>
        {onClose && <IconButton icon={X} label="Put away" onClick={onClose} />}
      </div>
    </Reveal>
  );
}

/* ---------- Inbox ---------- what happened while you were away. Reading one is a click on it; the dot fades and, under
 * "Unread", the row leaves. Put it in a Popover behind a bell, or on its own page. */
export type InboxItem = { id: string; title: ReactNode; body?: ReactNode; time: string; icon?: ReactNode; unread?: boolean; action?: ReactNode };

export function Inbox({ items, onRead, title = "Notifications", className }: { items: InboxItem[]; onRead: (ids: string[]) => void; title?: string; className?: string }) {
  const [tab, setTab] = useState<"all" | "unread">("all");
  const unread = items.filter((i) => i.unread);
  const shown = tab === "all" ? items : unread;
  return (
    <section aria-label={title} className={cn("flex min-h-0 flex-col", className)}>
      <header className="flex h-12 shrink-0 items-center justify-between pr-2 pl-4">
        <h2 className="type-control text-ink-strong">{title}</h2>
        <Button variant="ghost" icon={CheckCheck} disabled={!unread.length} onClick={() => onRead(unread.map((i) => i.id))}>Mark all read</Button>
      </header>
      <div className="px-4 pb-3"><SegmentedTabs fill label="Which ones" value={tab} onChange={setTab} options={[{ value: "all", label: "All" }, { value: "unread", label: "Unread", count: unread.length }]} /></div>
      <ScrollArea className="min-h-0 flex-1 border-t border-line">
        {shown.length === 0 && <div className="animate-fade"><EmptyState icon={InboxIcon} title="Nothing new" body="You have read everything." /></div>}
        <MotionList items={shown} getKey={(i) => i.id}>
          {(i) => (
            <div className="relative flex gap-3 border-b border-line px-4 py-3 transition-colors hover:bg-hover">
              {i.icon && <span aria-hidden className="grid size-7 shrink-0 place-items-center text-ink-3 [&>svg]:size-4">{i.icon}</span>}
              <div className="min-w-0 flex-1">
                <div className="flex gap-3 type-control">
                  {/* The button covers the row; an action on the row lies above it. */}
                  <button type="button" onClick={() => i.unread && onRead([i.id])} className={cn("min-w-0 flex-1 text-left outline-none after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent", i.unread ? "text-ink-strong" : "text-ink-2")}>{i.title}{i.unread && <span className="sr-only">, unread</span>}</button>
                  <span className="flex shrink-0 items-center gap-2 self-start text-ink-3 tabular-nums">{i.time}<span aria-hidden className={cn("size-1.5 rounded-full bg-accent transition-[opacity,scale] duration-200", !i.unread && "scale-50 opacity-0")} /></span>
                </div>
                {i.body && <p className="mt-0.5 type-text leading-4.5! text-ink-3">{i.body}</p>}
                {i.action && <div className="relative z-1 mt-2.5 flex w-fit gap-2">{i.action}</div>}
              </div>
            </div>
          )}
        </MotionList>
      </ScrollArea>
    </section>
  );
}

/* ---------- Notice stack ---------- a few notices that take the room of one. Point at the pile and it fans out, so you
 * can read and close each of them. They are equally tall, which keeps the pile tidy. */
export type Notice = { id: string; title: string; body?: string; time?: string; icon?: LucideIcon; tone?: Tone };
const INK: Record<Tone, string> = { neutral: "text-ink-3", good: "text-good", fair: "text-fair", warn: "text-warn-ink", bad: "text-bad" };
const TALL = 16; // in steps of --spacing, so it follows the density
const PEEK = 2;

export function NoticeStack({ items, onClose, label = "Notices", className }: { items: Notice[]; onClose: (id: string) => void; label?: string; className?: string }) {
  const [over, setOver] = useState(false);
  const open = over && items.length > 1;
  const n = items.length;
  const rows = (k: number) => `calc(var(--spacing) * ${k})`;
  return (
    <ul
      aria-label={label}
      onPointerEnter={() => setOver(true)}
      onPointerLeave={() => setOver(false)}
      onFocus={() => setOver(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOver(false)}
      // A tap opens it where there is no pointer to rest on it.
      onClick={() => setOver(true)}
      className={cn("relative w-80 max-w-full transition-[height] duration-300 ease-ui", className)}
      style={{ height: n ? rows(open ? n * TALL + (n - 1) * 2 : TALL + (Math.min(n, 3) - 1) * PEEK) : 0 }}
    >
      <AnimatePresence initial={false}>
        {items.map(({ id, title, body, time, icon: Icon, tone = "neutral" }, i) => {
          const hidden = !open && i > 2;
          return (
            <motion.li
              key={id}
              exit={{ opacity: 0, x: 24, transition: EXIT }}
              inert={!open && i > 0}
              className="absolute inset-x-0 top-0 origin-bottom transition-[translate,scale,opacity] duration-300 ease-ui"
              style={{ zIndex: n - i, height: rows(TALL), translate: `0 ${rows(open ? i * (TALL + 2) : Math.min(i, 2) * PEEK)}`, scale: open ? 1 : 1 - Math.min(i, 3) * 0.05, ...(hidden ? { opacity: 0 } : {}) }}
            >
              <div className="flex h-full items-center gap-3 rounded-panel bg-pop pr-2 pl-4 shadow-pop">
                <div className={cn("flex min-w-0 flex-1 items-center gap-3 transition-opacity duration-200", !open && i > 0 && "opacity-0")}>
                  {Icon && <Icon aria-hidden className={cn("size-4 shrink-0", INK[tone])} strokeWidth={1.75} />}
                  <div className="min-w-0 flex-1">
                    <p className="flex justify-between gap-3 type-control text-ink-strong"><span className="truncate">{title}</span>{time && <span className="shrink-0 text-ink-3">{time}</span>}</p>
                    {body && <p className="mt-0.5 truncate type-small text-ink-3">{body}</p>}
                  </div>
                  <IconButton icon={X} label={`Close ${title}`} onClick={() => onClose(id)} />
                </div>
              </div>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ul>
  );
}
