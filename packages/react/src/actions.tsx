"use client";

import { Check, ChevronDown, X, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react";
import { Button, IconButton, buttonClass, type ButtonVariant } from "./button.tsx";
import { cn } from "./cn.ts";
import { EXIT, MOVE, RollingNumber } from "./motion.tsx";
import { Menu, type MenuItem } from "./overlays.tsx";

/* ---------- Split button ---------- the usual action, with its less usual versions behind the arrow */
export function SplitButton({ icon, items, more = "More options", variant = "outline", onClick, disabled, children }: { icon?: LucideIcon; items: MenuItem[]; more?: string; variant?: Extract<ButtonVariant, "primary" | "outline" | "soft">; onClick?: () => void; disabled?: boolean; children: ReactNode }) {
  return (
    <span className="inline-flex">
      <Button icon={icon} variant={variant} disabled={disabled} onClick={onClick} className="rounded-r-none active:scale-100">{children}</Button>
      <Menu items={items} trigger={<Button variant={variant} disabled={disabled} aria-label={more} className={cn("group/more rounded-l-none px-1.5! active:scale-100", variant === "outline" ? "-ml-px" : variant === "primary" ? "ml-px" : "ml-0.5")}><ChevronDown aria-hidden className="size-3.5 transition-[rotate] duration-150 ease-ui group-data-[state=open]/more:rotate-180" strokeWidth={2} /></Button>} />
    </span>
  );
}

/* ---------- Hold button ---------- for something that cannot be undone and is too small for a dialog. It fills while it
 * is held, and only a full one counts. Letting go early takes it back. */
export function HoldButton({ children, done, icon: Icon, seconds = 1, onHeld, disabled, className }: { children: string; done: string; icon?: LucideIcon; seconds?: number; onHeld: () => void; disabled?: boolean; className?: string }) {
  const [state, setState] = useState<"rest" | "held" | "done">("rest");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const start = () => {
    if (state !== "rest") return;
    setState("held");
    timer.current = setTimeout(() => {
      setState("done");
      onHeld();
      timer.current = setTimeout(() => setState("rest"), 1600);
    }, seconds * 1000);
  };
  const stop = () => {
    if (state !== "held") return;
    clearTimeout(timer.current);
    setState("rest");
  };
  const ok = state === "done";
  const face = <>{ok ? <Check aria-hidden className="size-3.5" strokeWidth={2} /> : Icon && <Icon aria-hidden className="size-3.5" strokeWidth={1.75} />}{ok ? done : children}</>;
  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={`${children}. Hold to confirm`}
      onPointerDown={(e) => e.button === 0 && start()}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onKeyDown={(e) => {
        if (e.key !== " " && e.key !== "Enter") return;
        e.preventDefault();
        if (!e.repeat) start();
      }}
      onKeyUp={stop}
      onBlur={stop}
      onContextMenu={(e) => e.preventDefault()}
      className={buttonClass("danger", "md", cn("relative touch-none overflow-hidden", ok && "bg-good-soft text-good-ink", className))}
    >
      {face}
      {/* The same words again in white, uncovered from the left, so they stay readable on both sides of the edge. */}
      <span aria-hidden className={cn("absolute inset-0 flex items-center justify-center gap-1.5 bg-bad-solid text-white transition-[clip-path]", ok && "hidden")} style={state === "held" ? { clipPath: "inset(0)", transitionDuration: `${seconds}s`, transitionTimingFunction: "linear" } : { clipPath: "inset(0 100% 0 0)", transitionDuration: "200ms", transitionTimingFunction: "var(--ease-ui)" }}>{face}</span>
      <span role="status" className="sr-only">{ok ? done : ""}</span>
    </button>
  );
}

/* ---------- Action bar ---------- what you can do with the rows you picked. It floats over the end of the list, so
 * nothing moves when the first one is ticked. Escape lets them all go. */
export function ActionBar({ count, noun = "picked", onClear, className, children }: { count: number; noun?: string; onClear: () => void; className?: string; children: ReactNode }) {
  const open = count > 0;
  const clear = useEffectEvent(onClear);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && !e.defaultPrevented && clear();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);
  // The last number stays while it leaves: "0 picked" on the way out looks like a mistake.
  const [last, setLast] = useState(count);
  if (open && last !== count) setLast(count);
  return (
    <div className={cn("pointer-events-none sticky bottom-1 z-20 flex h-0 items-end justify-center", className)}>
      <AnimatePresence>
        {open && (
          <motion.div role="toolbar" aria-label={`${count} ${noun}`} initial={{ y: 16, opacity: 0, scale: 0.96 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 8, opacity: 0, scale: 0.98, transition: EXIT }} transition={MOVE} className="pointer-events-auto mb-3 flex items-center gap-1 rounded-panel bg-pop p-1.5 shadow-pop">
            <span className="flex items-center gap-1 pr-2 pl-2 type-control text-ink"><RollingNumber value={String(last)} />{noun}</span>
            <span aria-hidden className="mr-1 h-4 w-px bg-line-strong" />
            {children}
            <IconButton icon={X} label="Let them go" onClick={onClear} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
