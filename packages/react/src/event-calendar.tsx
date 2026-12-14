"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useState, type CSSProperties } from "react";
import { Button, IconButton } from "./button.tsx";
import { cn } from "./cn.ts";
import type { Hue } from "./data.tsx";
import { ENTER } from "./motion.tsx";
import { Popover } from "./overlays.tsx";

/* ---------- Event calendar ---------- a month with what happens in it. Days are text ("2026-12-14"), never a Date: a
 * day has no time zone, and a Date does. To pick a day in a form, use DatePicker. */
export type CalendarEvent = { id: string; day: string; title: string; time?: string; hue?: Hue };

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const iso = (d: Date) => d.toISOString().slice(0, 10);
const write = (day: string, style: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { ...style, timeZone: "UTC" }).format(new Date(day));

function Event({ event: e, onPick }: { event: CalendarEvent; onPick?: (event: CalendarEvent) => void }) {
  const style = { "--hue": `var(--color-c${e.hue ?? 1})` } as CSSProperties;
  return (
    <button type="button" onClick={() => onPick?.(e)} style={style} className="focus-ring flex h-5 w-full min-w-0 items-center gap-1.5 rounded-chip bg-[color-mix(in_oklab,var(--hue)_14%,transparent)] px-1.5 text-left type-axis text-[color-mix(in_oklab,var(--hue)_45%,var(--color-ink-strong))] transition-colors hover:bg-[color-mix(in_oklab,var(--hue)_26%,transparent)]">
      <span className="min-w-0 flex-1 truncate">{e.title}</span>
      {e.time && <span className="shrink-0 tabular-nums opacity-75 @max-3xl:hidden">{e.time}</span>}
    </button>
  );
}

export function EventCalendar({ events, start, today, onPick, className }: { events: CalendarEvent[]; start: string; today?: string; onPick?: (event: CalendarEvent) => void; className?: string }) {
  const [{ month, way }, setMonth] = useState({ month: start.slice(0, 7), way: 0 });
  const [y, m] = month.split("-").map(Number);
  const go = (by: number) => setMonth({ month: iso(new Date(Date.UTC(y, m - 1 + by, 1))).slice(0, 7), way: by });
  const now = today?.slice(0, 7);

  // Whole weeks from Monday, as many as this month needs.
  const before = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
  const length = Math.ceil((before + new Date(Date.UTC(y, m, 0)).getUTCDate()) / 7) * 7;
  const days = Array.from({ length }, (_, i) => iso(new Date(Date.UTC(y, m - 1, 1 - before + i))));
  const on = (day: string) => events.filter((e) => e.day === day).sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""));

  return (
    <section aria-label={write(`${month}-01`, { month: "long", year: "numeric" })} className={cn("@container overflow-hidden rounded-panel border border-line bg-raised", className)}>
      <header className="flex h-12 items-center gap-1 pr-2 pl-4">
        <h2 aria-live="polite" className="mr-auto type-title text-ink-strong">{write(`${month}-01`, { month: "long" })} <span className="text-ink-3">{y}</span></h2>
        {now && now !== month && <Button onClick={() => setMonth({ month: now, way: now > month ? 1 : -1 })} className="mr-1 animate-fade">Today</Button>}
        <IconButton icon={ChevronLeft} label="Previous month" onClick={() => go(-1)} />
        <IconButton icon={ChevronRight} label="Next month" onClick={() => go(1)} />
      </header>
      <div aria-hidden className="grid grid-cols-7 border-y border-line">{DAYS.map((d) => <span key={d} className="px-2 py-1.5 type-axis text-ink-3">{d}</span>)}</div>
      {/* The new month comes in from the side it is on. */}
      <motion.ol key={month} initial={way ? { opacity: 0, x: Math.sign(way) * 20 } : false} animate={{ opacity: 1, x: 0 }} transition={ENTER} className="grid grid-cols-7 gap-px bg-line">
        {days.map((day) => {
          const list = on(day);
          const out = !day.startsWith(month);
          const isToday = day === today;
          const show = list.length > 3 ? 2 : 3;
          const full = write(day, { weekday: "long", day: "numeric", month: "long" });
          return (
            <li key={day} aria-label={`${full}${isToday ? ", today" : ""}${list.length ? `, ${list.length} ${list.length === 1 ? "event" : "events"}` : ""}`} className={cn("min-w-0 p-1.5 @xl:min-h-27", out ? "bg-canvas" : "bg-raised")}>
              <span aria-hidden className={cn("mb-1 grid size-5.5 place-items-center rounded-full type-small tabular-nums", isToday ? "bg-solid text-on-ink" : out ? "text-ink-4" : "text-ink-2")}>{Number(day.slice(8))}</span>
              {list.length > 0 && (
                <>
                  <div className="grid gap-1 @max-xl:hidden">
                    {list.slice(0, show).map((e) => <Event key={e.id} event={e} onPick={onPick} />)}
                    {list.length > show && (
                      <Popover label={full} width="w-60" trigger={<button type="button" className="focus-ring h-5 rounded-chip px-1.5 text-left type-axis text-ink-3 transition-colors hover:bg-hover hover:text-ink">{list.length - show} more</button>}>
                        <p className="mb-3 type-control text-ink-strong">{full}</p>
                        <div className="grid gap-1.5">{list.map((e) => <Event key={e.id} event={e} onPick={onPick} />)}</div>
                      </Popover>
                    )}
                  </div>
                  {/* Too narrow for words: one dot each, and the day opens the list. */}
                  <div className="@xl:hidden">
                    <Popover label={full} width="w-60" trigger={<button type="button" aria-label={`${list.length} on ${full}`} className="focus-ring flex h-4 w-full items-center gap-1 rounded-chip px-1">{list.slice(0, 3).map((e) => <span key={e.id} className="size-1.5 rounded-full" style={{ background: `var(--color-c${e.hue ?? 1})` }} />)}</button>}>
                      <p className="mb-3 type-control text-ink-strong">{full}</p>
                      <div className="grid gap-1.5">{list.map((e) => <Event key={e.id} event={e} onPick={onPick} />)}</div>
                    </Popover>
                  </div>
                </>
              )}
            </li>
          );
        })}
      </motion.ol>
    </section>
  );
}
