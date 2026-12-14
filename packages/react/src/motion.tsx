"use client";

import { AnimatePresence, MotionConfig, motion, type Transition } from "motion/react";
import { Tooltip as RTooltip } from "radix-ui";
import { useState, type ReactNode } from "react";
import { cn } from "./cn.ts";
import { Toaster } from "./toast.tsx";

/* Motion rules, in short: it answers something the person did, it is over in under 300ms, and things used a hundred
 * times a day (row hover, ⌘K, the sidebar) do not move at all. Longer version: DESIGN.md */

/** Something already on screen moves: a tab thumb, a step bar. A spring, so a second
 * click can turn it around. No bounce: nobody threw it. */
export const MOVE: Transition = { type: "spring", duration: 0.3, bounce: 0 };
/** Something arrives. Leaving uses EXIT, which is quicker. */
export const ENTER: Transition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] };
export const EXIT: Transition = { duration: 0.13, ease: [0.22, 1, 0.36, 1] };

/** Goes once around the app. Follows the system's reduced-motion setting, lets a second tooltip open without the
 * wait, and holds the toasts. */
export function UIProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={ENTER}>
      <RTooltip.Provider delayDuration={300} skipDelayDuration={400}>
        {children}
        <Toaster />
      </RTooltip.Provider>
    </MotionConfig>
  );
}

/** One thing turns into another in the same spot: copy into a tick. Change `id` to swap. */
export function Swap({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-grid place-items-center", className)}>
      <AnimatePresence initial={false}>
        <motion.span key={id} className="col-start-1 row-start-1 grid place-items-center" initial={{ opacity: 0, scale: 0.8, filter: "blur(2px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.8, filter: "blur(2px)" }} transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}>
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Opens and closes to its own height, so what is below slides instead of jumping. */
export function Reveal({ open, className, children }: { open: boolean; className?: string; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0, transition: EXIT }} className={cn("overflow-hidden", className)}>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A figure whose digits roll when it changes: up when it grows, down when it shrinks. Takes the formatted text. */
export function RollingNumber({ value, className }: { value: string; className?: string }) {
  const number = (text: string) => Number(text.replace(/[^\d.-]/g, "")) || 0;
  const [last, setLast] = useState({ value, up: true });
  if (last.value !== value) setLast({ value, up: number(value) >= number(last.value) });
  const side = last.up ? 1 : -1;
  const chars = [...value];
  return (
    <span className={cn("whitespace-nowrap tabular-nums", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="inline-flex">
        {chars.map((char, i) => (
          // Counted from the right, so ones stay ones when a digit is added in front.
          <span key={chars.length - i} className="inline-grid overflow-y-clip">
            <AnimatePresence initial={false} custom={side}>
              <motion.span
                key={char}
                custom={side}
                className="col-start-1 row-start-1 text-center whitespace-pre"
                variants={{ from: (s: number) => ({ y: `${s * 70}%`, opacity: 0 }), at: { y: "0%", opacity: 1 }, to: (s: number) => ({ y: `${s * -70}%`, opacity: 0 }) }}
                initial="from"
                animate="at"
                exit="to"
                transition={{ type: "spring", duration: 0.4, bounce: 0, delay: Math.min(i, 6) * 0.015 }}
              >
                {char}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
      </span>
    </span>
  );
}

/** A list whose items slide in, and close the gap when one leaves. For short lists people edit, not for tables. */
export function MotionList<T>({ items, getKey, children, className }: { items: T[]; getKey: (item: T) => string; children: (item: T) => ReactNode; className?: string }) {
  return (
    <ul className={className}>
      <AnimatePresence initial={false}>
        {items.map((item) => (
          <motion.li key={getKey(item)} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0, transition: EXIT }} className="overflow-hidden">
            {children(item)}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
