"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { Swap } from "./motion.tsx";

/** The icon slot of a button that can load. With no icon, the spinner pushes the label aside instead of jumping in. */
export function ButtonIcon({ loading, spinner, children }: { loading: boolean; spinner: ReactNode; children?: ReactNode }) {
  if (children) return <Swap id={loading ? "spinner" : "icon"}>{loading ? spinner : children}</Swap>;
  return (
    <AnimatePresence initial={false}>
      {/* 14px wide; the margin cancels the button's 6px gap while it is closed. */}
      {loading && <motion.span className="flex overflow-hidden" initial={{ width: 0, marginRight: -6, opacity: 0 }} animate={{ width: 14, marginRight: 0, opacity: 1 }} exit={{ width: 0, marginRight: -6, opacity: 0 }}>{spinner}</motion.span>}
    </AnimatePresence>
  );
}
