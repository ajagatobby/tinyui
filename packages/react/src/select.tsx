"use client";

import { Command } from "cmdk";
import { Popover as RPopover, Select as RSelect } from "radix-ui";
import { Check, ChevronDown, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "./cn.ts";
import { useDensity } from "./density.tsx";
import { ScrollArea } from "./scroll-area.tsx";

export type Option = { value: string; label: string; icon?: ReactNode; hint?: string; disabled?: boolean };
export type OptionGroup = { label: string; options: Option[] };
type Options = Option[] | OptionGroup[];

const grouped = (options: Options): { label?: string; options: Option[] }[] => (options.length && "options" in options[0] ? (options as OptionGroup[]) : [{ options: options as Option[] }]);

const TRIGGER = "focus-ring inline-flex min-w-0 items-center justify-between gap-1.5 rounded-control bg-field px-2.5 text-left type-control text-ink transition-colors hover:bg-selected disabled:pointer-events-none disabled:opacity-45 data-placeholder:text-ink-3 not-focus-visible:aria-invalid:outline-1 not-focus-visible:aria-invalid:outline-bad";
const POP = "z-overlay animate-pop overflow-hidden rounded-panel bg-pop shadow-pop data-[state=closed]:animate-pop-out";
const ITEM = "flex min-h-7 cursor-pointer items-center gap-2 rounded-control px-2 py-1 type-control text-ink outline-none select-none data-disabled:opacity-45";
const GROUP = "px-2 pt-2 pb-1 type-small text-ink-3";
const Chevron = () => <ChevronDown aria-hidden className="size-3.5 shrink-0 text-ink-3" strokeWidth={1.75} />;

type Common = { options: Options; label: string; placeholder?: string; size?: "md" | "lg"; id?: string; className?: string; disabled?: boolean; "aria-describedby"?: string; "aria-invalid"?: true };
const height = (size: "md" | "lg" = "md") => (size === "lg" ? "h-8" : "h-7");

/** Up to about ten options. Longer lists: `Combobox`. */
export function Select({ options, value, onChange, label, placeholder = "Choose", size, className, disabled, ...rest }: Common & { value?: string; onChange?: (value: string) => void }) {
  const density = useDensity();
  return (
    <RSelect.Root value={value} onValueChange={onChange} disabled={disabled}>
      <RSelect.Trigger aria-label={label} className={cn(TRIGGER, height(size), className)} {...rest}>
        <span className="flex min-w-0 items-center gap-2 truncate"><RSelect.Value placeholder={placeholder} /></span>
        <Chevron />
      </RSelect.Trigger>
      <RSelect.Portal>
        <RSelect.Content {...density} position="popper" sideOffset={4} collisionPadding={8} className={cn(POP, "max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) origin-(--radix-select-content-transform-origin)")}>
          <ScrollArea as={RSelect.Viewport} className="flex-1" view="p-1">
            {grouped(options).map((g, i) => (
              <RSelect.Group key={g.label ?? i}>
                {g.label && <RSelect.Label className={GROUP}>{g.label}</RSelect.Label>}
                {g.options.map((o) => (
                  <RSelect.Item key={o.value} value={o.value} disabled={o.disabled} className={cn(ITEM, "data-highlighted:bg-selected")}>
                    <span className="min-w-0 flex-1">
                      <RSelect.ItemText><span className="flex items-center gap-2">{o.icon}{o.label}</span></RSelect.ItemText>
                      {o.hint && <span className="block type-small text-ink-3">{o.hint}</span>}
                    </span>
                    <RSelect.ItemIndicator><Check aria-hidden className="size-3.5" strokeWidth={2} /></RSelect.ItemIndicator>
                  </RSelect.Item>
                ))}
              </RSelect.Group>
            ))}
          </ScrollArea>
        </RSelect.Content>
      </RSelect.Portal>
    </RSelect.Root>
  );
}

function SearchList({ options, label, isOn, onPick, multiple, footer }: { options: Options; label: string; isOn: (value: string) => boolean; onPick: (value: string) => void; multiple?: boolean; footer?: ReactNode }) {
  return (
    <Command label={label} loop>
      <div className="flex h-9 items-center gap-2 border-b border-line px-3">
        <Search aria-hidden className="size-3.5 shrink-0 text-ink-3" strokeWidth={1.75} />
        <Command.Input placeholder="Search" className="h-full min-w-0 flex-1 bg-transparent type-control text-ink outline-none placeholder:text-ink-3" />
      </div>
      <ScrollArea as={Command.List} aria-multiselectable={multiple || undefined} className="max-h-64" view="p-1">
        <Command.Empty className="px-2 py-5 text-center type-text text-ink-3">Nothing matches</Command.Empty>
        {grouped(options).map((g, i) => (
          <Command.Group key={g.label ?? i} heading={g.label} className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:type-small [&_[cmdk-group-heading]]:text-ink-3">
            {g.options.map((o) => {
              const on = isOn(o.value);
              return (
                <Command.Item key={o.value} value={o.value} keywords={[o.label, o.hint ?? ""]} disabled={o.disabled} onSelect={() => onPick(o.value)} className={cn(ITEM, "data-[disabled=false]:opacity-100 data-[selected=true]:bg-selected")}>
                  {multiple && <span aria-hidden className={cn("grid size-3.5 shrink-0 place-items-center rounded-mark border", on ? "border-accent bg-accent text-white" : "border-line-strong bg-raised")}>{on && <Check className="size-2.5" strokeWidth={3.5} />}</span>}
                  {o.icon}
                  <span className="min-w-0 flex-1 truncate">{o.label}</span>
                  {o.hint && <span className="type-small text-ink-3">{o.hint}</span>}
                  {on && <span className="sr-only">selected</span>}
                  {on && !multiple && <Check aria-hidden className="size-3.5" strokeWidth={2} />}
                </Command.Item>
              );
            })}
          </Command.Group>
        ))}
      </ScrollArea>
      {footer}
    </Command>
  );
}

const SEARCH_POP = cn(POP, "w-(--radix-popover-trigger-width) min-w-56 origin-(--radix-popover-content-transform-origin) outline-none");

/** A select you can search. */
export function Combobox({ options, value, onChange, label, placeholder = "Choose", size, className, ...rest }: Common & { value?: string; onChange: (value: string) => void }) {
  const density = useDensity();
  const [open, setOpen] = useState(false);
  const current = grouped(options).flatMap((g) => g.options).find((o) => o.value === value);
  return (
    <RPopover.Root open={open} onOpenChange={setOpen}>
      <RPopover.Trigger aria-label={`${label}: ${current?.label ?? placeholder}`} data-placeholder={current ? undefined : ""} className={cn(TRIGGER, height(size), className)} {...rest}>
        <span className="flex min-w-0 items-center gap-2">{current?.icon}<span className="truncate">{current?.label ?? placeholder}</span></span>
        <Chevron />
      </RPopover.Trigger>
      <RPopover.Portal>
        <RPopover.Content {...density} align="start" aria-label={label} sideOffset={4} collisionPadding={8} className={SEARCH_POP}>
          <SearchList
            options={options}
            label={label}
            isOn={(v) => v === value}
            onPick={(v) => {
              onChange(v);
              setOpen(false);
            }}
          />
        </RPopover.Content>
      </RPopover.Portal>
    </RPopover.Root>
  );
}

/** Pick several. The trigger names one choice, or counts them. */
export function MultiSelect({ options, value, onChange, label, placeholder = "Any", size, className, ...rest }: Common & { value: string[]; onChange: (value: string[]) => void }) {
  const density = useDensity();
  const all = grouped(options).flatMap((g) => g.options);
  const text = value.length === 0 ? placeholder : value.length === 1 ? (all.find((o) => o.value === value[0])?.label ?? value[0]) : `${value.length} selected`;
  return (
    <RPopover.Root>
      <RPopover.Trigger aria-label={`${label}: ${text}`} data-placeholder={value.length ? undefined : ""} className={cn(TRIGGER, height(size), className)} {...rest}>
        <span className="truncate">{text}</span>
        <Chevron />
      </RPopover.Trigger>
      <RPopover.Portal>
        <RPopover.Content {...density} align="start" aria-label={label} sideOffset={4} collisionPadding={8} className={SEARCH_POP}>
          <SearchList
            multiple
            options={options}
            label={label}
            isOn={(v) => value.includes(v)}
            onPick={(v) => onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v])}
            footer={value.length > 0 && <button type="button" onClick={() => onChange([])} className="focus-ring-in h-9 w-full border-t border-line px-3 text-left type-control text-ink-3 hover:text-ink">Clear</button>}
          />
        </RPopover.Content>
      </RPopover.Portal>
    </RPopover.Root>
  );
}
