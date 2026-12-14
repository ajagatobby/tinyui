"use client";

import { createContext, useContext, type ReactNode } from "react";
import { cn } from "./cn.ts";

/* How much room everything takes. One setting moves heights, gaps, icons, text and corners together, so no component
 * needs its own version. "compact" is the default. The values are in density.css.
 *
 * The whole app: <html data-density="roomy">. One part of it: <Density value="roomy">. */
export type DensityValue = "compact" | "comfortable" | "roomy";
export const DENSITIES: { value: DensityValue; label: string }[] = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "roomy", label: "Roomy" },
];

const Inside = createContext<DensityValue | undefined>(undefined);

export function Density({ value, className, children }: { value: DensityValue; className?: string; children: ReactNode }) {
  return (
    <Inside value={value}>
      <div data-density={value} className={cn(className)}>{children}</div>
    </Inside>
  );
}

/** For what opens on top of the page: it is drawn outside the part it belongs to, so it has to bring the setting along. */
export const useDensity = () => ({ "data-density": useContext(Inside) });

/* ---------- Letting people choose ---------- kept in the browser, like the theme */
const KEY = "density";

export function setDensity(value: DensityValue) {
  document.documentElement.dataset.density = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Private windows may not keep it. It still works until the page is closed.
  }
}
