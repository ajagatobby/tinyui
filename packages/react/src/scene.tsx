"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { Spinner } from "./button.tsx";
import { cn } from "./cn.ts";
import { Density } from "./density.tsx";
import { EXIT, MOVE } from "./motion.tsx";

/* A picture with one small piece of the product on it. For onboarding: each step gets the
 * piece it is about, never just something nice to look at. */

/** Change `id` and the card makes room for the next one. `art` stays, so only the card moves. `behind` stays too:
 * put the product itself there, and the card gets smaller and moves to the corner to leave it in view. Without a
 * card you see just that. Only a picture: say the same in words beside it. */
export function Scene({ id, art, behind, className, children }: { id: string; art: string; behind?: ReactNode; className?: string; children?: ReactNode }) {
  return (
    <div inert aria-hidden className={cn("relative isolate grid size-full overflow-clip rounded-[calc(var(--radius-panel)+8px)] bg-[#cfe4fb] px-[10%] select-none", behind ? "items-end justify-items-end px-[7%] pb-[7%]" : "items-center justify-items-center", className)}>
      <img src={art} alt="" className="absolute inset-0 -z-10 size-full object-cover dark:brightness-90" />
      {behind}
      <AnimatePresence initial={false} mode="popLayout">
        {children && <motion.div
          key={id}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, transition: EXIT }}
          transition={{ type: "spring", duration: 0.5, bounce: 0 }}
          className={cn("relative w-full", behind ? "max-w-76" : "max-w-88")}
        >
          {/* In front of the product it is the smaller one of the two. */}
          {behind ? <Density value="comfortable">{children}</Density> : children}
        </motion.div>}
      </AnimatePresence>
    </div>
  );
}

/** Dark in both themes, so it stands out on the picture. `note` says that the numbers are made up. */
export function SceneCard({ icon, title, note, className, children }: { icon?: ReactNode; title: string; note?: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("dark relative overflow-hidden rounded-dialog bg-raised p-4 text-ink ring-1 ring-white/12 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.45),0_8px_16px_-8px_rgb(0_0_0/0.3)]", className)}>
      <div className="mb-3 flex items-center gap-2 type-control">
        {icon}
        {title}
        {note && <span className="ml-auto type-small text-ink-3">{note}</span>}
      </div>
      {children}
    </div>
  );
}

/** Things that happen one after the other. By itself it plays once. With `done` it shows how far something real is. */
export function SceneSteps({ steps, done }: { steps: { label: string; note?: string }[]; done?: number }) {
  const still = useReducedMotion();
  const [played, setPlayed] = useState(0);
  const plays = done === undefined;
  const last = steps.length;
  useEffect(() => {
    if (!plays || played >= last) return;
    const timer = setTimeout(() => setPlayed((n) => n + 1), played ? 550 : 700);
    return () => clearTimeout(timer);
  }, [plays, played, last]);
  const at = plays ? (still ? last : played) : done;
  return (
    <ol>
      {steps.map(({ label, note }, i) => {
        const on = i < at;
        const now = !plays && i === at;
        return (
          <li key={label} className={cn("relative flex h-11 items-center gap-3 type-control transition-opacity duration-300", !on && !now && "opacity-30")}>
            {i < last - 1 && <motion.span initial={false} animate={{ scaleY: on ? 1 : 0 }} transition={{ ...MOVE, delay: on ? 0.2 : 0 }} className="absolute top-8.5 left-2.5 h-5 w-px origin-top bg-good/60" />}
            <span className="relative grid size-5 shrink-0 place-items-center">
              {now && <Spinner className="text-ink-3" />}
              <motion.span initial={false} animate={{ scale: on ? 1 : 0.5, opacity: on ? 1 : 0 }} transition={{ type: "spring", duration: 0.4, bounce: 0.35 }} className="absolute inset-0 grid place-items-center rounded-full bg-good text-[#06210f]">
                <Check className="size-3" strokeWidth={3} />
              </motion.span>
            </span>
            <span className="min-w-0 flex-1 truncate">{label}</span>
            {note && <span className="text-ink-3 tabular-nums">{note}</span>}
          </li>
        );
      })}
    </ol>
  );
}
