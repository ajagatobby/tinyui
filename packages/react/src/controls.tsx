"use client";

import { Checkbox as RCheckbox, RadioGroup as RRadio, Slider as RSlider, Switch as RSwitch } from "radix-ui";
import { Minus, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "./cn.ts";
import { MOVE } from "./motion.tsx";

/* ---------- Segmented tabs ---------- #EDEDED track, 8px outside, 7px inside, 1px between */
export type TabOption<T extends string = string> = { value: T; label: string; count?: number; icon?: LucideIcon };

export function SegmentedTabs<T extends string>({ options, value, onChange, label, fill, iconOnly, className }: { options: TabOption<T>[]; value: T; onChange: (value: T) => void; label: string; fill?: boolean; iconOnly?: boolean; className?: string }) {
  const name = useId();
  return (
    <div role="radiogroup" aria-label={label} className={cn("inline-flex h-7 rounded-control bg-track p-px", fill && "flex w-full", className)}>
      {options.map((o) => (
        <label key={o.value} className={cn("relative flex cursor-pointer items-center justify-center gap-1.5 rounded-inner type-control whitespace-nowrap text-ink-3 transition-colors duration-150 hover:text-ink has-checked:text-ink focus-ring-within", iconOnly ? "px-1.5" : "px-3", fill && "flex-1")}>
          <input type="radio" name={name} value={o.value} checked={o.value === value} onChange={() => onChange(o.value)} className="absolute inset-0 z-1 cursor-pointer opacity-0" />
          {/* One thumb that slides. It only measures when the value changes. */}
          {o.value === value && <motion.span aria-hidden layoutId={name} layoutDependency={value} transition={MOVE} style={{ borderRadius: "var(--radius-inner)" }} className="absolute inset-0 bg-thumb shadow-thumb" />}
          {o.icon && <o.icon aria-hidden className="relative size-4" strokeWidth={1.75} />}
          <span className={iconOnly ? "sr-only" : "relative"}>{o.label}</span>
          {o.count !== undefined && <span className="relative tabular-nums text-ink-2">{o.count}</span>}
        </label>
      ))}
    </div>
  );
}

export function Checkbox({ className, ...rest }: ComponentProps<typeof RCheckbox.Root>) {
  return (
    <RCheckbox.Root className={cn("focus-ring group relative grid size-3.5 shrink-0 place-items-center rounded-mark border border-line-strong bg-raised transition-colors before:absolute before:-inset-2 hover:border-ink-4 data-[state=checked]:border-accent data-[state=checked]:bg-accent data-[state=indeterminate]:border-accent data-[state=indeterminate]:bg-accent disabled:opacity-45", className)} {...rest}>
      <RCheckbox.Indicator className="text-white">
        <svg aria-hidden viewBox="0 0 10 10" className="size-2.5 group-data-[state=indeterminate]:hidden" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round"><path d="M1.6 5.4 4 7.7 8.4 2.6" pathLength={1} className="animate-tick" /></svg>
        <Minus aria-hidden className="hidden size-2.5 group-data-[state=indeterminate]:block" strokeWidth={3.5} />
      </RCheckbox.Indicator>
    </RCheckbox.Root>
  );
}

export function Switch({ className, ...rest }: ComponentProps<typeof RSwitch.Root>) {
  return (
    <RSwitch.Root className={cn("group focus-ring relative h-4.5 w-8 shrink-0 rounded-full bg-tick transition-colors duration-150 data-[state=checked]:bg-accent disabled:opacity-45", className)} {...rest}>
      {/* It stretches toward where it is going while you hold it. */}
      <RSwitch.Thumb className="block h-3.5 w-3.5 translate-x-0.5 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] transition-[translate,width] duration-200 ease-ui group-active:w-4.5 data-[state=checked]:translate-x-4 group-active:data-[state=checked]:translate-x-3" />
    </RSwitch.Root>
  );
}

/* ---------- Radio ---------- `cards` gives each option its own box, for choices that need explaining */
export type RadioOption = { value: string; label: string; body?: string; icon?: ReactNode; disabled?: boolean; trailing?: ReactNode };

export function RadioGroup({ options, value, onChange, label, cards, className }: { options: RadioOption[]; value: string; onChange: (value: string) => void; label: string; cards?: boolean; className?: string }) {
  const id = useId();
  return (
    <RRadio.Root aria-label={label} value={value} onValueChange={onChange} className={cn("grid", "gap-3", className)}>
      {options.map((o) => (
        <label key={o.value} className={cn("flex cursor-pointer items-start gap-2.5 has-disabled:cursor-default has-disabled:opacity-45", cards && "rounded-panel border border-line-strong bg-raised p-4 transition-colors hover:bg-hover has-data-[state=checked]:border-accent has-data-[state=checked]:bg-raised")}>
          <RRadio.Item value={o.value} disabled={o.disabled} aria-labelledby={`${id}-${o.value}`} className="focus-ring mt-px grid size-3.5 shrink-0 place-items-center rounded-full border border-line-strong bg-raised transition-colors hover:border-ink-4 data-[state=checked]:border-accent data-[state=checked]:bg-accent">
            <RRadio.Indicator className="size-1.5 animate-pop rounded-full bg-white" />
          </RRadio.Item>
          {o.icon && <span className="grid size-4 shrink-0 place-items-center text-ink-3">{o.icon}</span>}
          <span className="min-w-0 flex-1">
            <span id={`${id}-${o.value}`} className="block type-control text-ink">{o.label}</span>
            {o.body && <span className="mt-0.5 block type-text leading-4.5! text-ink-3">{o.body}</span>}
          </span>
          {o.trailing}
        </label>
      ))}
    </RRadio.Root>
  );
}

/* ---------- Slider ---------- one value, or two for a range. The value shows above the thumb while it moves. */
export function Slider({ value, onChange, onCommit, min = 0, max = 100, step = 1, label, format = String, marks, disabled, className }: { value: number[]; onChange: (value: number[]) => void; onCommit?: (value: number[]) => void; min?: number; max?: number; step?: number; label: string; format?: (value: number) => string; marks?: { value: number; label: string }[]; disabled?: boolean; className?: string }) {
  return (
    <div className={cn("w-full", className)}>
      <RSlider.Root value={value} onValueChange={onChange} onValueCommit={onCommit} min={min} max={max} step={step} minStepsBetweenThumbs={1} disabled={disabled} className="relative flex h-7 w-full touch-none items-center select-none data-disabled:opacity-45">
        <RSlider.Track className="relative h-1.5 grow overflow-hidden rounded-full bg-track">
          <RSlider.Range className="absolute h-full bg-accent" />
        </RSlider.Track>
        {value.map((v, i) => (
          <RSlider.Thumb key={i} aria-label={value.length > 1 ? `${label}, ${i ? "highest" : "lowest"}` : label} aria-valuetext={format(v)} className="group/thumb focus-ring relative block size-4 cursor-grab rounded-full bg-white shadow-knob before:absolute before:-inset-2 active:cursor-grabbing">
            <span aria-hidden className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 rounded-chip bg-solid px-1.5 py-0.5 type-small whitespace-nowrap text-on-ink tabular-nums opacity-0 origin-bottom scale-90 transition-[opacity,scale] duration-150 ease-ui group-focus-visible/thumb:scale-100 group-focus-visible/thumb:opacity-100 group-active/thumb:scale-100 group-active/thumb:opacity-100">{format(v)}</span>
          </RSlider.Thumb>
        ))}
      </RSlider.Root>
      {marks && (
        // Inset by half a thumb, where the slider really starts and ends.
        <div aria-hidden className="relative mx-2 h-4">
          {marks.map((m) => (
            <span key={m.value} className={cn("absolute top-0 type-axis whitespace-nowrap text-ink-3", m.value === min ? "-left-2" : m.value === max ? "-right-2" : "-translate-x-1/2")} style={m.value === min || m.value === max ? undefined : { left: `${((m.value - min) / (max - min)) * 100}%` }}>{m.label}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Check cards ---------- pick any number of things that need an icon or a sentence. With `max`, the rest
 * switch off once that many are picked: say the limit in the question. */
export type CheckOption = { value: string; label: string; body?: string; icon?: LucideIcon; trailing?: ReactNode };

export function CheckCards({ options, value, onChange, label, max = Infinity, className }: { options: CheckOption[]; value: string[]; onChange: (value: string[]) => void; label: string; max?: number; className?: string }) {
  return (
    <div role="group" aria-label={label} className={cn("grid gap-3", className)}>
      {options.map(({ value: v, label: name, body, icon: Icon, trailing }) => {
        const on = value.includes(v);
        const off = !on && value.length >= max;
        return (
          <label key={v} className="relative flex cursor-pointer items-center gap-2.5 rounded-panel border border-line-strong bg-raised p-4 transition-[border-color,background-color,scale,opacity] duration-150 select-none hover:bg-hover active:scale-[0.99] has-data-[state=checked]:border-accent has-data-[state=checked]:bg-raised has-disabled:pointer-events-none has-disabled:opacity-45">
            {Icon && <Icon aria-hidden className={cn("size-4 shrink-0 transition-colors", on ? "text-ink" : "text-ink-3")} strokeWidth={1.75} />}
            <span className="min-w-0 flex-1">
              <span className="block type-control text-ink">{name}</span>
              {body && <span className="mt-0.5 block type-text leading-4.5! text-ink-3">{body}</span>}
            </span>
            {trailing}
            <Checkbox checked={on} disabled={off} onCheckedChange={() => onChange(on ? value.filter((x) => x !== v) : [...value, v])} />
          </label>
        );
      })}
    </div>
  );
}
