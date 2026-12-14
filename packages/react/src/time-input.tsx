"use client";

import { Clock } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "./cn.ts";
import { FIELD, type FieldProps } from "./fields.tsx";

const two = (n: number) => String(n).padStart(2, "0");

/* ---------- Time input ---------- hours and minutes as two parts. Type four digits, or use the arrow keys. `value` is
 * "09:30", always with 24 hours. `step` is what one arrow key adds to the minutes. */
export function TimeInput({ value, onChange, label, step = 5, className, ...field }: { value: string; onChange: (value: string) => void; label: string; step?: number; className?: string } & Partial<FieldProps>) {
  const [h, m] = value.split(":").map(Number);
  const box = useRef<HTMLSpanElement>(null);
  const [typed, setTyped] = useState(""); // the first digit, while we wait for the second
  const go = (part: number) => (box.current?.querySelectorAll("[role=spinbutton]")[part] as HTMLElement | undefined)?.focus();

  const key = (e: KeyboardEvent, part: 0 | 1) => {
    const now = part ? m : h;
    const max = part ? 59 : 23;
    const set = (n: number) => onChange(part ? `${two(h)}:${two(n)}` : `${two(n)}:${two(m)}`);
    if (/^\d$/.test(e.key)) {
      e.preventDefault();
      const n = Number(typed + e.key);
      const whole = n > max ? Number(e.key) : n;
      set(whole);
      // A second digit cannot follow, so the next part is up.
      const done = typed !== "" || whole * 10 > max;
      setTyped(done ? "" : e.key);
      if (done && !part) go(1);
      return;
    }
    const by = { ArrowUp: 1, ArrowDown: -1 }[e.key];
    if (by) {
      e.preventDefault();
      setTyped("");
      const one = part ? step : 1;
      // On to the next full step, and around at the end.
      const next = (by > 0 ? Math.floor(now / one) + 1 : Math.ceil(now / one) - 1) * one;
      set(next > max ? 0 : next < 0 ? Math.floor(max / one) * one : next);
    }
    if (e.key === "ArrowLeft" && part) go(0);
    if (e.key === "ArrowRight" && !part) go(1);
  };
  const part = (i: 0 | 1) => (
    <span
      id={i ? undefined : field.id}
      role="spinbutton"
      tabIndex={0}
      inputMode="numeric"
      aria-label={`${label}, ${i ? "minutes" : "hours"}`}
      aria-describedby={field["aria-describedby"]}
      aria-invalid={field["aria-invalid"]}
      aria-valuenow={i ? m : h}
      aria-valuemin={0}
      aria-valuemax={i ? 59 : 23}
      aria-valuetext={two(i ? m : h)}
      onKeyDown={(e) => key(e, i)}
      onBlur={() => setTyped("")}
      className="cursor-default rounded-mark px-0.5 py-px tabular-nums outline-none select-none focus:bg-solid focus:text-on-ink"
    >
      {two(i ? m : h)}
    </span>
  );
  return (
    <span ref={box} role="group" aria-label={label} className={cn(FIELD, "h-8 w-fit pr-3 focus-within:outline-2", className)}>
      <Clock aria-hidden className="size-3.5 shrink-0 text-ink-3" strokeWidth={1.75} />
      <span className="flex items-center">{part(0)}<span aria-hidden className="text-ink-3">:</span>{part(1)}</span>
    </span>
  );
}
