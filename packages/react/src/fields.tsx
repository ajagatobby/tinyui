"use client";

import { Check, Copy, Eye, EyeOff, Minus, Plus, Search, Upload, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type ComponentProps, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "./cn.ts";
import { MOVE, Reveal, Swap } from "./motion.tsx";

/* Filled, no outline until focus. The box carries the states, so anything can sit beside the text. */
export const FIELD =
  "flex items-center gap-1.5 rounded-control bg-field px-2.5 type-control text-ink outline-offset-1 outline-accent has-[input:focus-visible]:outline-2 has-[[aria-invalid]]:not-has-[input:focus-visible]:outline-1 has-[[aria-invalid]]:not-has-[input:focus-visible]:outline-bad has-[input:disabled]:opacity-45";
const BARE = "h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-ink-3";
const INSIDE = "focus-ring relative -mr-1 grid size-6 shrink-0 place-items-center rounded-chip text-ink-3 transition-colors hover:bg-selected hover:text-ink disabled:pointer-events-none disabled:opacity-40";

/** Label, control, then a hint or an error. The control gets the id and the error state. */
export type FieldProps = { id: string; "aria-describedby"?: string; "aria-invalid"?: true };

export function Field({ label, hint, error, optional, children }: { label: string; hint?: string; error?: string; optional?: boolean; children: (props: FieldProps) => ReactNode }) {
  const id = useId();
  const note = error ?? hint;
  return (
    // content-start: beside a taller field it must not spread out to the same height.
    <div className="grid grid-cols-1 content-start">
      <label htmlFor={id} className="mb-2 flex items-center justify-between type-control text-ink">
        {label}
        {optional && <span className="text-ink-3">Optional</span>}
      </label>
      {children({ id, "aria-describedby": note ? `${id}-note` : undefined, "aria-invalid": error ? true : undefined })}
      <Reveal open={!!note}>
        {/* Keyed, so a hint fades into the error instead of changing under your eyes. */}
        <motion.p key={error ? "error" : "hint"} id={`${id}-note`} initial={{ opacity: 0, y: -3 }} animate={{ opacity: 1, y: 0 }} className={cn("pt-2 type-text leading-4!", error ? "text-bad-ink" : "text-ink-3")}>{note}</motion.p>
      </Reveal>
    </div>
  );
}

/** Stacks the fields of a form, so every form has the same rhythm: 8 inside a field, 20 to the next one. */
export function Fields({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("grid grid-cols-1 gap-5", className)}>{children}</div>;
}

/** `before` and `after` take a unit, an icon or a small button. */
export function Input({ className, before, after, ...rest }: InputHTMLAttributes<HTMLInputElement> & { before?: ReactNode; after?: ReactNode; ref?: ComponentProps<"input">["ref"] }) {
  return (
    <span className={cn(FIELD, "h-8 w-full", className)}>
      {before && <span className="shrink-0 text-ink-3 [&>svg]:size-4">{before}</span>}
      <input className={BARE} {...rest} />
      {after && <span className="shrink-0 text-ink-3 [&>svg]:size-4">{after}</span>}
    </span>
  );
}

export function Textarea({ className, ...rest }: ComponentProps<"textarea">) {
  return <textarea className={cn("focus-ring min-h-20 w-full resize-y rounded-control bg-field px-2.5 py-2 type-control leading-5! text-ink placeholder:text-ink-3 not-focus-visible:aria-invalid:outline-1 not-focus-visible:aria-invalid:outline-bad disabled:opacity-45", className)} {...rest} />;
}

export function SearchInput({ className, label = "Search", after, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label?: string; after?: ReactNode }) {
  return (
    <span className={cn(FIELD, "h-7 w-56 px-2", className)}>
      <Search aria-hidden className="size-3.5 shrink-0 text-ink-3" strokeWidth={1.75} />
      <input type="search" aria-label={label} placeholder={label} className={BARE} {...rest} />
      {after}
    </span>
  );
}

export function PasswordInput(props: Omit<ComponentProps<typeof Input>, "type" | "after">) {
  const [shown, setShown] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <Input
      {...props}
      type={shown ? "text" : "password"}
      after={
        <button type="button" aria-label={shown ? "Hide password" : "Show password"} onClick={() => setShown((v) => !v)} className={INSIDE}>
          <Swap id={shown ? "hide" : "show"}><Icon aria-hidden className="size-4" strokeWidth={1.75} /></Swap>
        </button>
      }
    />
  );
}

/** A number with minus and plus. Typing is free; the value is kept in range when you leave the field. */
export function NumberInput({ value, onChange, min = -Infinity, max = Infinity, step = 1, before, after, className, ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "min" | "max" | "step"> & { value: number; onChange: (value: number) => void; min?: number; max?: number; step?: number; before?: ReactNode; after?: ReactNode }) {
  const [draft, setDraft] = useState<string | null>(null);
  const set = (n: number) => {
    setDraft(null);
    if (Number.isFinite(n)) onChange(Math.min(max, Math.max(min, Number(n.toFixed(6)))));
  };
  const commit = () => draft !== null && set(draft.trim() === "" ? NaN : Number(draft));
  return (
    <span className={cn(FIELD, "h-8 w-full", className)}>
      {before && <span className="shrink-0 text-ink-3">{before}</span>}
      <input
        inputMode="decimal"
        role="spinbutton"
        aria-valuenow={value}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        className={cn(BARE, "tabular-nums")}
        value={draft ?? String(value)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
          if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
          e.preventDefault();
          set(value + (e.key === "ArrowUp" ? step : -step));
        }}
        {...rest}
      />
      {after && <span className="shrink-0 text-ink-3">{after}</span>}
      <span className="-mr-1.5 flex shrink-0">
        {/* The arrow keys do the same, so these stay out of the tab order. */}
        <button type="button" tabIndex={-1} aria-label="Less" disabled={value <= min} onClick={() => set(value - step)} className={cn(INSIDE, "mr-0")}><Minus aria-hidden className="size-3.5" /></button>
        <button type="button" tabIndex={-1} aria-label="More" disabled={value >= max} onClick={() => set(value + step)} className={cn(INSIDE, "mr-0")}><Plus aria-hidden className="size-3.5" /></button>
      </span>
    </span>
  );
}

/** Read-only value with a copy button: IDs, links, keys. */
export function CopyField({ value, label, className }: { value: string; label: string; className?: string }) {
  return (
    <span className={cn(FIELD, "h-8 w-full", className)}>
      <input readOnly aria-label={label} value={value} onFocus={(e) => e.target.select()} className={cn(BARE, "truncate type-code")} />
      <CopyButton value={value} label={`Copy ${label.toLowerCase()}`} />
    </span>
  );
}

export function CopyButton({ value, label = "Copy", className }: { value: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  const Icon = done ? Check : Copy;
  return (
    <button
      type="button"
      aria-label={done ? "Copied" : label}
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
      className={cn(INSIDE, className)}
    >
      <Swap id={done ? "done" : "copy"}><Icon aria-hidden className={cn("size-3.5", done && "text-good-ink")} strokeWidth={1.75} /></Swap>
    </button>
  );
}

/** One-time code. It is a single real input under the boxes, so paste and phone autofill work. */
export function CodeInput({ value, onChange, length = 6, label = "Verification code", invalid: wrong, id, ...field }: Partial<FieldProps> & { value: string; onChange: (value: string) => void; length?: number; label?: string; invalid?: boolean }) {
  const [focused, setFocused] = useState(false);
  const at = Math.min(value.length, length - 1);
  const invalid = wrong || !!field["aria-invalid"];
  return (
    // A wrong code shakes its head once.
    <motion.span className="relative inline-flex gap-1.5" initial={false} animate={{ x: invalid ? [0, -6, 5, -3, 2, 0] : 0 }} transition={{ duration: 0.36 }}>
      {Array.from({ length }, (_, i) => (
        <span key={i} aria-hidden className={cn("grid h-10 w-9 place-items-center rounded-control bg-field text-[calc(16px+var(--type-plus))] font-medium text-ink tabular-nums outline-offset-1", focused && i === at ? "outline-2 outline-accent" : invalid && "outline-1 outline-bad")}>
          {value[i] ? <motion.span key={value[i]} initial={{ opacity: 0, y: 5, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.16 }}>{value[i]}</motion.span> : (focused && i === at ? <span className="h-4 w-px animate-loading bg-ink" /> : null)}
        </span>
      ))}
      <input
        id={id}
        aria-label={id ? undefined : label}
        aria-describedby={field["aria-describedby"]}
        aria-invalid={invalid || undefined}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={length}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, length))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="absolute inset-0 cursor-text opacity-0"
      />
    </motion.span>
  );
}

/** Several short values. Enter or a comma adds one, Backspace on an empty field removes the last. */
export function TagInput({ value, onChange, placeholder, className, ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange"> & { value: string[]; onChange: (value: string[]) => void }) {
  const [draft, setDraft] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const add = (text: string) => {
    const next = text.split(",").map((t) => t.trim()).filter((t, i, all) => t && !value.includes(t) && all.indexOf(t) === i);
    if (next.length) onChange([...value, ...next]);
    setDraft("");
  };
  return (
    <span onClick={() => input.current?.focus()} className={cn(FIELD, "min-h-8 w-full cursor-text flex-wrap gap-1 px-1 py-1", className)}>
      <AnimatePresence initial={false} mode="popLayout">
      {value.map((t) => (
        <motion.span key={t} layout="position" layoutDependency={value} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.12 } }} transition={MOVE} className="flex h-6 max-w-full items-center gap-0.5 rounded-chip bg-raised pr-0.5 pl-2 type-small text-ink shadow-thumb">
          <span className="truncate">{t}</span>
          <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((x) => x !== t))} className="focus-ring grid size-5 place-items-center rounded-mark text-ink-3 hover:text-ink"><X aria-hidden className="size-3" /></button>
        </motion.span>
      ))}
      </AnimatePresence>
      <input
        ref={input}
        value={draft}
        placeholder={value.length ? undefined : placeholder}
        onChange={(e) => (e.target.value.includes(",") ? add(e.target.value) : setDraft(e.target.value))}
        onBlur={() => add(draft)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && draft.trim()) {
            e.preventDefault();
            add(draft);
          }
          if (e.key === "Backspace" && !draft && value.length) onChange(value.slice(0, -1));
        }}
        className={cn(BARE, "h-6 min-w-20 px-1.5")}
        {...rest}
      />
    </span>
  );
}

/** Drop files or click to choose. It only hands over the files; the app uploads and shows progress. */
export function FileDrop({ onFiles, accept, multiple, title = "Drop a file here or choose one", hint }: { onFiles: (files: File[]) => void; accept?: string; multiple?: boolean; title?: string; hint?: string }) {
  const [over, setOver] = useState(false);
  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const files = [...e.dataTransfer.files];
        if (files.length) onFiles(multiple ? files : files.slice(0, 1));
      }}
      className={cn("grid cursor-pointer justify-items-center rounded-panel border border-dashed px-6 py-7 text-center focus-ring-within transition-colors", over ? "border-accent bg-fair-soft" : "border-line-strong hover:bg-hover")}
    >
      <Upload aria-hidden className={cn("mb-2 size-5 transition-[translate,color] duration-200 ease-ui", over ? "-translate-y-1 text-accent-ink" : "text-ink-3")} strokeWidth={1.5} />
      <span className="type-control text-ink">{title}</span>
      {hint && <span className="mt-0.5 type-text text-ink-3">{hint}</span>}
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        className="sr-only"
        onChange={(e) => {
          if (e.target.files?.length) onFiles([...e.target.files]);
          e.target.value = "";
        }}
      />
    </label>
  );
}
