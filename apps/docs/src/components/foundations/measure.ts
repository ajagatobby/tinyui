"use client";

import { useState, useSyncExternalStore } from "react";

/* The values on these pages are read from the running CSS. They are read again when the theme or the density changes. */
function watch(again: () => void) {
  const look = new MutationObserver(again);
  look.observe(document.documentElement, { attributeFilter: ["class", "data-density"] });
  // The switches on these pages change the density of one part.
  const inside = new MutationObserver(again);
  inside.observe(document.body, { subtree: true, attributeFilter: ["data-density"] });
  return () => {
    look.disconnect();
    inside.disconnect();
  };
}

/** Give `ref` to a box. `read` gets what is in it. Empty on the server. */
export function useMeasure(read: (el: HTMLElement) => string) {
  const [box, ref] = useState<HTMLElement | null>(null);
  const value = useSyncExternalStore(watch, () => (box?.firstElementChild ? read(box.firstElementChild as HTMLElement) : ""), () => "");
  return [ref, value] as const;
}

export const useDark = () => useSyncExternalStore(watch, () => document.documentElement.classList.contains("dark"), () => false);

/* A build shortens values: #fff, .18s, #0000004d. Write them out again, the way a person would. */
const tidy = (value: string) =>
  value
    .replace(/#([0-9a-f]{3,4})(?![0-9a-f])/gi, (_, short: string) => `#${short.replace(/./g, "$&$&")}`)
    .replace(/#([0-9a-f]{6})([0-9a-f]{2})(?![0-9a-f])/gi, (_, rgb: string, a: string) => `rgb(${[0, 2, 4].map((i) => parseInt(rgb.slice(i, i + 2), 16)).join(" ")} / ${Math.round(parseInt(a, 16) / 2.55) / 100})`)
    .replace(/(?<![\d.])(\d*\.\d+|\d+)s\b/g, (_, s: string) => `${Math.round(Number(s) * 1000)}ms`)
    .replace(/(?<![\d])\.(\d)/g, "0.$1");

/** A variable of the theme, as it is right now. */
export const variable = (name: string) => tidy(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
export const colour = (name: string) => variable(`--color-${name}`);

/* How far two colours are apart for the eye, the way WCAG counts it: 1 is the same, 21 is black on white. Text needs 4.5. */
function light(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a: string, b: string) {
  const [low, high] = [light(a), light(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}
