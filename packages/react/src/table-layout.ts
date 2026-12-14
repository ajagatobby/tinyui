"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

/* How someone arranged a table: kept in their browser, under the table's id. */

export type TableLayout = {
  /** Every column, in the order they were dragged into. */
  order?: string[];
  hidden?: string[];
  /** The columns there were when some were hidden or shown. */
  known?: string[];
  /** Columns that stay on the left while the rest scrolls. */
  pinned?: string[];
  /** Once one column is resized, all of them have a width. */
  widths?: Record<string, number>;
  /** Those widths were taken with the tighter cells. */
  snug?: boolean;
  compact?: boolean;
  group?: string;
};

export const WIDTH = { min: 64, max: 720, usual: 160 };
const PREFIX = "table:";
const kept = new Map<string, string>();
const listeners = new Set<() => void>();

function read(id: string) {
  if (!kept.has(id)) {
    let saved = "";
    try {
      saved = localStorage.getItem(PREFIX + id) ?? "";
    } catch {} // storage is off: it works until the page closes
    kept.set(id, saved);
  }
  return kept.get(id)!;
}

function write(id: string, layout: TableLayout | null) {
  const text = layout ? JSON.stringify(layout) : "";
  kept.set(id, text);
  try {
    if (text) localStorage.setItem(PREFIX + id, text);
    else localStorage.removeItem(PREFIX + id);
  } catch {}
  listeners.forEach((tell) => tell());
}

const subscribe = (tell: () => void) => {
  listeners.add(tell);
  return () => void listeners.delete(tell);
};

/** Anything that is not a layout is ignored, also one from an older version. */
function parse(text: string): TableLayout {
  try {
    const v = JSON.parse(text || "{}") as Record<string, unknown>;
    const list = (x: unknown) => (Array.isArray(x) && x.every((k) => typeof k === "string") ? (x as string[]) : undefined);
    const widths = v.widths && typeof v.widths === "object" ? Object.fromEntries(Object.entries(v.widths).filter(([, w]) => typeof w === "number" && w >= WIDTH.min && w <= WIDTH.max)) : undefined;
    return { order: list(v.order), hidden: list(v.hidden), known: list(v.known), pinned: list(v.pinned), widths: widths as Record<string, number> | undefined, snug: v.snug === true, compact: v.compact === true, group: typeof v.group === "string" ? v.group : undefined };
  } catch {
    return {};
  }
}

/** The layout, a way to change parts of it, and a way to start over. */
export function useTableLayout(id: string) {
  const text = useSyncExternalStore(subscribe, () => read(id), () => "");
  const layout = useMemo(() => parse(text), [text]);
  const change = useCallback((part: TableLayout) => write(id, { ...parse(read(id)), ...part }), [id]);
  const reset = useCallback(() => write(id, null), [id]);
  return { layout, changed: !!text, change, reset };
}

/** The saved order, with columns that are new since then next to the one they come after. */
export function inOrder(keys: string[], saved: string[] = []) {
  const order = saved.filter((k) => keys.includes(k));
  keys.forEach((k, i) => {
    if (!order.includes(k)) order.splice(i ? order.indexOf(keys[i - 1]) + 1 : 0, 0, k);
  });
  return order;
}
