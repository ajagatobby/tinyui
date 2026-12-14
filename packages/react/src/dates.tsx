"use client";

import { Popover as RPopover } from "radix-ui";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { Button, buttonClass } from "./button.tsx";
import { cn } from "./cn.ts";
import { ScrollArea } from "./scroll-area.tsx";
import { useDensity } from "./density.tsx";

export type { DateRange };

const short = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric" });
/** Servers and browsers put different thin spaces around the dash, and React then calls the two pages different. */
const written = (range: DateRange) => short.formatRange(range.from!, range.to ?? range.from!).replace(/[\u2009\u202f]/g, " ");
const DAY = "focus-ring relative z-1 grid size-7 place-items-center rounded-control type-control tabular-nums hover:bg-selected";

export function Calendar({ className, ...props }: ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      showOutsideDays
      weekStartsOn={1}
      className={cn("relative p-3", className)}
      classNames={{
        months: "flex flex-wrap gap-6",
        month_caption: "flex h-7 items-center justify-center",
        caption_label: "type-control text-ink",
        nav: "absolute inset-x-3 top-3 z-1 flex justify-between",
        button_previous: buttonClass("ghost", "md", "w-7 px-0! aria-disabled:opacity-40"),
        button_next: buttonClass("ghost", "md", "w-7 px-0! aria-disabled:opacity-40"),
        month_grid: "mt-2 border-separate border-spacing-y-0.5",
        weekday: "h-7 w-8 type-axis font-medium text-ink-3",
        day: "h-7 w-8 p-0 text-center [&>button]:mx-auto",
        day_button: DAY,
        today: "[&>button]:font-semibold [&>button]:text-accent-ink",
        outside: "[&>button]:text-ink-3",
        disabled: "opacity-40 [&>button]:pointer-events-none",
        selected: "",
        range_start: "rounded-l-control bg-selected [&>button]:bg-solid! [&>button]:text-on-ink!",
        range_middle: "bg-selected",
        range_end: "rounded-r-control bg-selected [&>button]:bg-solid! [&>button]:text-on-ink!",
      }}
      // In range mode the range_* classes style the ends; a single date styles itself.
      modifiersClassNames={props.mode === "single" ? { selected: "[&>button]:bg-solid! [&>button]:text-on-ink!" } : undefined}
      components={{ Chevron: ({ orientation }) => (orientation === "left" ? <ChevronLeft aria-hidden className="size-4" strokeWidth={1.75} /> : <ChevronRight aria-hidden className="size-4" strokeWidth={1.75} />) }}
      {...props}
    />
  );
}

const TRIGGER = "focus-ring inline-flex items-center gap-2 rounded-control bg-field px-2.5 type-control text-ink transition-colors hover:bg-selected data-placeholder:text-ink-3";
const POP = "z-overlay origin-(--radix-popover-content-transform-origin) animate-pop rounded-panel bg-pop shadow-pop outline-none data-[state=closed]:animate-pop-out";

export function DatePicker({ value, onChange, label, placeholder = "Pick a date", size = "md", className, id }: { value?: Date; onChange: (value: Date | undefined) => void; label: string; placeholder?: string; size?: "md" | "lg"; className?: string; id?: string }) {
  const density = useDensity();
  const [open, setOpen] = useState(false);
  const text = value ? short.format(value) : placeholder;
  return (
    <RPopover.Root open={open} onOpenChange={setOpen}>
      <RPopover.Trigger id={id} aria-label={`${label}: ${text}`} data-placeholder={value ? undefined : ""} className={cn(TRIGGER, size === "lg" ? "h-8" : "h-7", className)}>
        <CalendarIcon aria-hidden className="size-3.5 text-ink-3" strokeWidth={1.75} />
        {text}
      </RPopover.Trigger>
      <RPopover.Portal>
        <RPopover.Content {...density} align="start" aria-label={label} sideOffset={4} collisionPadding={8} className={POP}>
          <Calendar
            mode="single"
            autoFocus
            selected={value}
            defaultMonth={value}
            onSelect={(d) => {
              onChange(d);
              setOpen(false);
            }}
          />
        </RPopover.Content>
      </RPopover.Portal>
    </RPopover.Root>
  );
}

type Preset = { label: string; range: () => DateRange };
const same = (a?: DateRange, b?: DateRange) => a?.from?.toDateString() === b?.from?.toDateString() && a?.to?.toDateString() === b?.to?.toDateString();

/** A component of its own, so `range` is only called once the picker is open. It asks what day it is, and a page that is
 * made ahead of time cannot know: Next.js stops the build there. */
function Presets({ presets, draft, onPick }: { presets: Preset[]; draft?: DateRange; onPick: (range: DateRange) => void }) {
  return (
    <div className="flex gap-px p-2 max-sm:flex-wrap max-sm:border-b sm:w-36 sm:flex-col sm:border-r border-line">
      {presets.map((p) => <button key={p.label} type="button" onClick={() => onPick(p.range())} className={cn("focus-ring flex h-7 items-center rounded-control px-2 type-control transition-colors", same(p.range(), draft) ? "bg-selected text-ink" : "text-ink-3 hover:bg-hover hover:text-ink")}>{p.label}</button>)}
    </div>
  );
}

/** Two months side by side, with shortcuts. Nothing changes until Apply. */
export function DateRangePicker({ value, onChange, label, presets = [], placeholder = "Any time", className }: { value?: DateRange; onChange: (value: DateRange | undefined) => void; label: string; presets?: Preset[]; placeholder?: string; className?: string }) {
  const density = useDensity();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<DateRange | undefined>(value);
  const [month, setMonth] = useState<Date | undefined>(value?.from);
  const text = value?.from ? (presets.find((p) => same(p.range(), value))?.label ?? written(value)) : placeholder;
  return (
    <RPopover.Root
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) {
          setDraft(value);
          setMonth(value?.from);
        }
      }}
    >
      <RPopover.Trigger aria-label={`${label}: ${text}`} data-placeholder={value?.from ? undefined : ""} className={cn(TRIGGER, "h-7", className)}>
        <CalendarIcon aria-hidden className="size-3.5 text-ink-3" strokeWidth={1.75} />
        {text}
      </RPopover.Trigger>
      <RPopover.Portal>
        <RPopover.Content {...density} align="start" aria-label={label} sideOffset={4} collisionPadding={8} className={cn(POP, "flex max-h-(--radix-popover-content-available-height) flex-col")}>
          <ScrollArea>
            <div className="flex max-sm:flex-col">
              {presets.length > 0 && <Presets presets={presets} draft={draft} onPick={(r) => { setDraft(r); setMonth(r.from); }} />}
              <Calendar mode="range" numberOfMonths={2} selected={draft} onSelect={setDraft} month={month} onMonthChange={setMonth} className="max-sm:[&_.rdp-month:nth-child(2)]:hidden" />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-line p-2 pl-3">
              <span className="type-control text-ink-3">{draft?.from ? written(draft) : "Pick a start date"}</span>
              <span className="flex gap-1.5">
                <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
                <Button
                  variant="primary"
                  disabled={!draft?.from}
                  onClick={() => {
                    onChange(draft?.from ? { from: draft.from, to: draft.to ?? draft.from } : undefined);
                    setOpen(false);
                  }}
                >
                  Apply
                </Button>
              </span>
            </div>
          </ScrollArea>
        </RPopover.Content>
      </RPopover.Portal>
    </RPopover.Root>
  );
}
