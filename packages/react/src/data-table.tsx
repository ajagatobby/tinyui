"use client";

import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ChevronDown, ChevronRight, Copy, Download, Ellipsis, ExternalLink, EyeOff, Link2, MoveHorizontal, Pin, PinOff, RotateCcw, Rows3, Settings2, SquareArrowOutUpRight, TableProperties, X } from "lucide-react";
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button, IconButton, Kbd } from "./button.tsx";
import { cn } from "./cn.ts";
import { Checkbox } from "./controls.tsx";
import { InfoTip, Menu, type MenuItem } from "./overlays.tsx";
import { ScrollArea } from "./scroll-area.tsx";
import { inOrder, useTableLayout, WIDTH } from "./table-layout.ts";
import { toast } from "./toast.tsx";

/* ---------- Data table ----------
 * A table people can make their own. The header and the pinned columns stay put while the rest scrolls. Columns can be
 * dragged, resized, pinned and hidden, and the table remembers it. Rows can be sorted, grouped, picked, added up,
 * copied and downloaded, with the mouse or the keyboard.
 *
 * Cells are ready-made nodes, so a server page can fill it. */

export type DataColumn = {
  key: string;
  label: string;
  align?: "right";
  help?: string;
  /** Takes the room that is left over. Otherwise the last column does. */
  wide?: boolean;
  sort?: boolean;
  /** Rows can be put together by this column. Needs `values`. */
  group?: boolean;
  /** Add up `values` of picked rows and of groups, written like this. */
  sum?: Intl.NumberFormatOptions;
  /** Not shown until someone asks for it. */
  hidden?: boolean;
  /** Long text goes onto more lines. */
  wrap?: boolean;
};

export type DataRow = {
  id: string;
  /** What the row is called, for screen readers. */
  name: string;
  cells: Record<string, ReactNode>;
  /** The plain value behind a cell, for sorting, grouping and adding up. */
  values?: Record<string, string | number | undefined>;
  /** Where the record opens. One of the cells must have a link to it. */
  href?: string;
};

export type Sort = { key: string; desc: boolean };

/* Widths are kept at the compact size, and drawn larger in a roomier one. */
const PICK = 40; // the checkbox column
const MENU = 40; // the last column: table settings, and the menu of a row
const label = "type-control";
const drawn = (width: number) => `calc(${width}px * var(--density))`;
const kept = (width: number) => Math.min(WIDTH.max, Math.max(WIDTH.min, width));

export function DataTable({ id, label: name, columns, rows, sort: given, onSort, pick = true, fill, className }: {
  /** The arrangement is remembered under this. */
  id: string;
  label: string;
  columns: DataColumn[];
  rows: DataRow[];
  /** With `onSort` the page sorts. Without it the table does, by `values`. */
  sort?: Sort;
  onSort?: (sort: Sort) => void;
  pick?: boolean;
  /** Take the height of the parent and scroll inside it. Otherwise the table only scrolls when it is taller than the window. */
  fill?: boolean;
  className?: string;
}) {
  const { layout, changed, change, reset } = useTableLayout(id);
  const region = useRef<HTMLDivElement>(null);
  const scale = () => Number(region.current && getComputedStyle(region.current).getPropertyValue("--density")) || 1;
  const [own, setOwn] = useState<Sort | undefined>(given);
  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set());
  const [closed, setClosed] = useState<ReadonlySet<string>>(new Set());
  const [at, setAt] = useState<string>();
  const [drag, setDrag] = useState<{ key: string; x: number; y: number; line: number; box: DOMRect }>();
  const [sizing, setSizing] = useState<Record<string, number>>();
  const [said, say] = useState("");
  const lastPick = useRef<string>(undefined);

  /* Which columns, in what order. Pinned ones come first. */
  const byKey = useMemo(() => new Map(columns.map((c) => [c.key, c])), [columns]);
  const order = useMemo(() => inOrder(columns.map((c) => c.key), layout.order), [columns, layout.order]);
  // A column that is newer than what was saved still starts the way it was meant to.
  const hidden = useMemo(
    () => [...(layout.hidden ?? []), ...columns.filter((c) => c.hidden && !(layout.hidden && (layout.known ?? []).includes(c.key))).map((c) => c.key)],
    [columns, layout.hidden, layout.known],
  );
  const pinned = useMemo(() => layout.pinned ?? [columns[0].key], [columns, layout.pinned]);
  const shown = useMemo(() => {
    const on = order.filter((k) => !hidden.includes(k));
    return [...on.filter((k) => pinned.includes(k)), ...on.filter((k) => !pinned.includes(k))].map((k) => byKey.get(k)!);
  }, [order, hidden, pinned, byKey]);
  const pins = shown.filter((c) => pinned.includes(c.key)).length;
  const widths = sizing ?? layout.widths;
  const wide = shown.findLast((c) => c.wide)?.key ?? shown.at(-1)?.key;

  /* Which rows, in what order. */
  const sort = onSort ? given : own;
  const sorted = useMemo(() => {
    if (onSort || !sort) return rows;
    const by = (r: DataRow) => r.values?.[sort.key];
    return [...rows].sort((a, b) => {
      const [x, y] = [by(a), by(b)];
      if (x === undefined || y === undefined) return x === y ? 0 : x === undefined ? 1 : -1; // nothing recorded goes last
      const d = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y), "en", { numeric: true });
      return sort.desc ? -d : d;
    });
  }, [rows, sort, onSort]);
  const group = layout.group && byKey.get(layout.group)?.group ? byKey.get(layout.group) : undefined;
  const groups = useMemo(() => {
    if (!group) return [{ key: "", rows: sorted }];
    const found = new Map<string, DataRow[]>();
    for (const r of sorted) {
      const key = String(r.values?.[group.key] ?? "");
      found.set(key, [...(found.get(key) ?? []), r]);
    }
    return [...found].map(([key, rows]) => ({ key, rows }));
  }, [group, sorted]);
  const seen = groups.flatMap((g) => (group && closed.has(g.key) ? [] : g.rows));
  const chosen = sorted.filter((r) => picked.has(r.id));

  /* Where each pinned column starts depends on how wide the ones before it are. */
  const sized = !!layout.widths;
  const tight = !!layout.snug;
  useLayoutEffect(() => {
    const el = region.current;
    if (!el) return;
    const heads = [...el.querySelectorAll<HTMLElement>("th[data-pin]")];
    const place = () => {
      // Only a little too wide: tighter cells, so it does not slide about by a few pixels.
      // Widths someone chose themselves keep the cells they were chosen with.
      if (sized) el.toggleAttribute("data-snug", tight);
      else if (!el.querySelector("colgroup")) {
        el.removeAttribute("data-snug");
        const over = el.scrollWidth - el.clientWidth;
        el.toggleAttribute("data-snug", over > 0 && over <= shown.length * 8);
      }
      let left = pick ? PICK * scale() : 0;
      heads.forEach((th, i) => {
        el.style.setProperty(`--pin-${i}`, `${left}px`);
        left += th.offsetWidth;
      });
      // On a small screen the pinned columns would cover everything: then only the first one stays.
      el.toggleAttribute("data-tight", left > el.clientWidth * 0.6);
      scrolled(el);
    };
    const watch = new ResizeObserver(place);
    heads.forEach((th) => watch.observe(th));
    watch.observe(el);
    if (el.firstElementChild) watch.observe(el.firstElementChild);
    return () => watch.disconnect();
  }, [shown, pins, pick, sized, tight]);

  useEffect(() => {
    if (!said) return;
    const timer = setTimeout(() => say(""), 2000);
    return () => clearTimeout(timer);
  }, [said]);

  const sortBy = (key: string, desc?: boolean) => {
    // Biggest first, then smallest. A second click turns it around.
    const next = { key, desc: desc ?? !(sort?.key === key && sort.desc) };
    if (onSort) onSort(next);
    else setOwn(next);
  };

  /* ---------- Moving and sizing columns ---------- */

  const move = (key: string, beside: string, after: boolean, pin: boolean) => {
    const rest = order.filter((k) => k !== key);
    rest.splice(rest.indexOf(beside) + (after ? 1 : 0), 0, key);
    change({ order: rest, pinned: pin ? [...new Set([...pinned, key])] : pinned.filter((k) => k !== key) });
    say(`Moved ${byKey.get(key)!.label} ${after ? "after" : "before"} ${byKey.get(beside)!.label}`);
  };

  const head = (key: string) => region.current?.querySelector<HTMLElement>(`th[data-key="${CSS.escape(key)}"]`);
  const measured = () => Object.fromEntries(shown.map((c) => [c.key, kept(Math.ceil((head(c.key)?.getBoundingClientRect().width ?? WIDTH.usual) / scale()))]));

  const setWidths = (widths: Record<string, number>) => change({ widths, snug: region.current?.hasAttribute("data-snug") });

  const startDrag = (key: string) => (e: ReactPointerEvent<HTMLElement>) => {
    const el = region.current;
    // A finger scrolls the table. It moves columns with the menu.
    if (!el || e.button !== 0 || e.pointerType === "touch" || (e.target as Element).closest("[data-still]")) return;
    const start = { x: e.clientX, y: e.clientY };
    let now = start;
    let frame = 0;
    let drop: { beside: string; after: boolean; pin: boolean } | undefined;
    const stop = new AbortController();

    const follow = () => {
      const frameBox = el.getBoundingClientRect();
      // Near an edge the table scrolls along.
      if (now.x > frameBox.right - 56) el.scrollLeft += 14;
      else if (now.x < frameBox.left + 56) el.scrollLeft -= 14;
      const heads = [...el.querySelectorAll<HTMLElement>("th[data-key]")].map((th) => ({ key: th.dataset.key!, pin: th.hasAttribute("data-pin"), box: th.getBoundingClientRect() }));
      const edge = Math.max(frameBox.left, ...heads.filter((h) => h.pin).map((h) => h.box.right));
      const pin = now.x < edge;
      // Columns that slid under the pinned ones cannot be dropped on.
      const spots = heads.filter((h) => (pin ? h.pin : !h.pin && h.box.right > edge));
      const before = spots.find((h) => now.x < h.box.left + h.box.width / 2);
      const spot = before ?? spots.at(-1);
      drop = spot && { beside: spot.key, after: !before, pin };
      const line = spot ? (before ? spot.box.left : spot.box.right) : now.x;
      setDrag({ key, ...now, line: Math.min(frameBox.right - 1, Math.max(edge, line)), box: frameBox });
      frame = requestAnimationFrame(follow);
    };
    const end = (keep: boolean) => {
      const moved = !!frame;
      cancelAnimationFrame(frame);
      stop.abort();
      setDrag(undefined);
      if (!moved) return;
      // Letting go is not a click on the header.
      const eat = (c: Event) => { c.preventDefault(); c.stopPropagation(); };
      addEventListener("click", eat, { capture: true, once: true });
      setTimeout(() => removeEventListener("click", eat, { capture: true }));
      if (keep && drop && drop.beside !== key) move(key, drop.beside, drop.after, drop.pin);
    };
    const on = { signal: stop.signal };
    addEventListener("pointermove", (m) => {
      now = { x: m.clientX, y: m.clientY };
      if (!frame && Math.hypot(now.x - start.x, now.y - start.y) > 5) follow();
    }, on);
    addEventListener("pointerup", () => end(true), on);
    addEventListener("pointercancel", () => end(false), on);
    addEventListener("keydown", (k) => { if (k.key === "Escape") { k.stopPropagation(); end(false); } }, { ...on, capture: true });
  };

  const startSize = (key: string) => (e: ReactPointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const all = { ...measured(), ...layout.widths };
    const [x, from] = [e.clientX, all[key]];
    let next = all;
    const stop = new AbortController();
    const done = () => { stop.abort(); setSizing(undefined); if (next !== all) setWidths(next); };
    addEventListener("pointermove", (m) => { next = { ...all, [key]: kept(Math.round(from + (m.clientX - x) / scale())) }; setSizing(next); }, { signal: stop.signal });
    addEventListener("pointerup", done, { signal: stop.signal });
    addEventListener("pointercancel", done, { signal: stop.signal });
  };
  const resize = (key: string, by: number) => {
    const all = { ...measured(), ...layout.widths };
    setWidths({ ...all, [key]: kept(all[key] + by) });
  };
  /** As wide as the longest thing in it. */
  const fit = (key: string) => {
    const cells = region.current?.querySelectorAll<HTMLElement>(`[data-key="${CSS.escape(key)}"]`) ?? [];
    const need = Math.max(...[...cells].map((cell) => {
      const copy = cell.cloneNode(true) as HTMLElement;
      copy.querySelectorAll("[data-still]").forEach((n) => n.remove());
      copy.style.cssText = "position:fixed;visibility:hidden;width:max-content;max-width:none;display:block;height:auto";
      copy.querySelectorAll<HTMLElement>("*").forEach((n) => (n.style.maxWidth = "none"));
      cell.parentElement!.append(copy);
      const width = copy.offsetWidth;
      copy.remove();
      return width;
    }));
    setWidths({ ...measured(), ...layout.widths, [key]: kept(Math.ceil(need / scale()) + 4) });
  };

  /* ---------- Rows ---------- */

  const toggle = (rowId: string, range: boolean) => {
    const ids = seen.map((r) => r.id);
    const [a, b] = [ids.indexOf(lastPick.current ?? ""), ids.indexOf(rowId)];
    const on = !picked.has(rowId);
    const next = new Set(picked);
    for (const one of range && a >= 0 ? ids.slice(Math.min(a, b), Math.max(a, b) + 1) : [rowId]) {
      if (on) next.add(one);
      else next.delete(one);
    }
    lastPick.current = rowId;
    setPicked(next);
  };
  const rowOf = (rowId: string) => region.current?.querySelector<HTMLElement>(`tr[data-id="${CSS.escape(rowId)}"]`);
  const linkOf = (rowId: string) => {
    const href = rows.find((r) => r.id === rowId)?.href;
    return href ? [...(rowOf(rowId)?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? [])].find((a) => a.getAttribute("href") === href) : undefined;
  };
  /** Through the link in the row, so it opens the way the app opens links. */
  const open = (rowId: string, apart = false) => {
    const link = linkOf(rowId);
    if (apart && link) window.open(link.href, "_blank", "noopener");
    else link?.click();
  };

  const clicked = (e: MouseEvent<HTMLElement>) => {
    const target = e.target as Element;
    const tr = target.closest<HTMLElement>("tr[data-id]");
    // Menus are drawn elsewhere on the page, but their clicks still arrive here.
    if (!tr || !e.currentTarget.contains(target)) return;
    if (target.closest("[data-pick]")) return toggle(tr.dataset.id!, e.shiftKey);
    if (target.closest("a, button, input, label, [role=button]") || getSelection()?.toString()) return;
    setAt(tr.dataset.id);
    open(tr.dataset.id!, e.metaKey || e.ctrlKey);
  };

  const keys = (e: KeyboardEvent<HTMLElement>) => {
    // Typing in, or using, something inside the table is not a shortcut.
    if (e.target !== e.currentTarget || e.metaKey || e.ctrlKey || e.altKey) return;
    const i = seen.findIndex((r) => r.id === at);
    const step = { ArrowDown: 1, j: 1, ArrowUp: -1, k: -1 }[e.key];
    if (step) {
      const next = seen[Math.min(seen.length - 1, Math.max(0, i < 0 ? 0 : i + step))];
      if (!next) return;
      e.preventDefault();
      setAt(next.id);
      rowOf(next.id)?.scrollIntoView({ block: "nearest" });
      say(next.name);
    } else if (at && e.key === "Enter") {
      open(at);
    } else if (at && pick && (e.key === " " || e.key === "x")) {
      e.preventDefault();
      toggle(at, e.shiftKey);
    } else if (e.key === "Escape" && picked.size) {
      setPicked(new Set());
    }
  };

  /* ---------- Taking it along ---------- */

  /** What the cells say, in the order they are in now. */
  const written = (some: DataRow[]) => [shown.map((c) => c.label), ...some.map((r) => shown.map((c) => textOf(rowOf(r.id)?.querySelector(`[data-key="${CSS.escape(c.key)}"]`))))];
  const copy = async (some: DataRow[]) => {
    try {
      await navigator.clipboard.writeText(written(some).map((line) => line.join("\t")).join("\n"));
      toast(some.length === 1 ? "Row copied" : `${some.length} rows copied`);
    } catch {
      toast("The browser did not allow copying");
    }
  };
  const download = (some: DataRow[]) => {
    // A cell that starts like a formula would run in a spreadsheet, so it gets a quote in front.
    const cell = (t: string) => `"${(/^[=+@\t]|^-(?![\d.])/.test(t) ? `'${t}` : t).replace(/"/g, '""')}"`;
    const url = URL.createObjectURL(new Blob([`﻿${written(some).map((line) => line.map(cell).join(",")).join("\r\n")}`], { type: "text/csv" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  // Rows in a folded group are not on the page, so they have no text to take.
  const rowsHere = `${seen.length} ${seen.length === 1 ? "row" : "rows"}`;

  const settings: MenuItem[] = [
    { label: "Columns", icon: TableProperties, items: order.map((k) => ({ label: byKey.get(k)!.label, checked: !hidden.includes(k), disabled: !hidden.includes(k) && shown.length === 1, onSelect: () => change({ known: columns.map((x) => x.key), hidden: hidden.includes(k) ? hidden.filter((x) => x !== k) : [...hidden, k] }) })) },
    ...(columns.some((c) => c.group) ? [{ label: "Group by", icon: Rows3, items: [{ label: "Nothing", checked: !group, onSelect: () => change({ group: undefined }) }, ...columns.filter((c) => c.group).map((c) => ({ label: c.label, checked: group === c, onSelect: () => { setClosed(new Set()); change({ group: c.key }); } }))] }] : []),
    { label: "Compact rows", checked: !!layout.compact, onSelect: () => change({ compact: !layout.compact }) },
    "divider",
    { label: `Copy ${rowsHere}`, icon: Copy, onSelect: () => copy(seen) },
    { label: `Download ${rowsHere} (CSV)`, icon: Download, onSelect: () => download(seen) },
    "divider",
    { label: "Back to how it was", icon: RotateCcw, disabled: !changed, onSelect: reset },
  ];

  const menuOf = (c: DataColumn, i: number): MenuItem[] => {
    const pin = i < pins;
    const [left, right] = [shown[i - 1], shown[i + 1]];
    const lead = c.align === "right" ? { up: "Lowest first", down: "Highest first" } : { up: "A to Z", down: "Z to A" };
    return [
      ...(c.sort ? ([{ label: lead.down, icon: ArrowDown, checked: undefined, onSelect: () => sortBy(c.key, true) }, { label: lead.up, icon: ArrowUp, onSelect: () => sortBy(c.key, false) }, "divider"] as MenuItem[]) : []),
      ...(c.group ? [{ label: group === c ? "Stop grouping" : "Group by this", icon: Rows3, onSelect: () => { setClosed(new Set()); change({ group: group === c ? undefined : c.key }); } }] : []),
      { label: pin ? "Unpin" : "Pin to the left", icon: pin ? PinOff : Pin, onSelect: () => change({ pinned: pin ? pinned.filter((k) => k !== c.key) : [...pinned, c.key] }) },
      { label: "Move left", icon: ArrowLeft, disabled: !left, onSelect: () => left && move(c.key, left.key, false, i - 1 < pins) },
      { label: "Move right", icon: ArrowRight, disabled: !right, onSelect: () => right && move(c.key, right.key, true, i + 1 < pins) },
      { label: "Width", icon: MoveHorizontal, items: [{ label: "Fit to what is in it", onSelect: () => fit(c.key) }, { label: "Wider", onSelect: () => resize(c.key, 40) }, { label: "Narrower", onSelect: () => resize(c.key, -40) }] },
      "divider",
      { label: "Hide", icon: EyeOff, disabled: shown.length === 1, onSelect: () => change({ known: columns.map((x) => x.key), hidden: [...hidden, c.key] }) },
    ];
  };

  const across = shown.length + (pick ? 1 : 0) + (widths ? 1 : 0) + 1;
  const height = layout.compact ? "h-9" : "h-11";
  const all = seen.length > 0 && seen.every((r) => picked.has(r.id));
  const least = widths && PICK * (pick ? 1 : 0) + MENU + shown.reduce((a, c) => a + (widths[c.key] ?? WIDTH.usual), 0);
  const line = "border-line border-b not-last:border-r";
  const top = "sticky top-0 bg-raised h-10 px-4 group-data-snug/table:px-3 font-medium text-ink-3";

  return (
    <div className={cn("relative flex min-h-0 min-w-0 flex-col", fill && "flex-1", className)}>
      <ScrollArea
        ref={region}
        role="region"
        aria-label={`${name}. Use the arrow keys to go through the rows${pick ? ", X to pick one" : ""} and Enter to open one.`}
        tabIndex={0}
        onKeyDown={keys}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAt(undefined)}
        // Set on the element itself: scrolling must not draw the table again.
        onScroll={(e) => scrolled(e.currentTarget)}
        start="calc(var(--spacing) * 10)"
        className={fill ? "flex-1" : "max-h-[calc(100dvh-8rem)]"}
        view={cn("group/table focus-ring", drag && "cursor-grabbing select-none")}
      >
        <table style={widths && { tableLayout: "fixed", minWidth: drawn(least as number) }} className={cn("w-full border-separate border-spacing-0 text-left", label, widths && "[&_td_.max-w-56]:max-w-full [&_td_.max-w-64]:max-w-full", layout.compact && "[&_td_.py-2]:py-1")}>
          {widths && (
            <colgroup>
              {pick && <col style={{ width: drawn(PICK) }} />}
              {shown.map((c) => <col key={c.key} style={{ width: drawn(widths[c.key] ?? WIDTH.usual) }} />)}
              <col />
              <col style={{ width: drawn(MENU) }} />
            </colgroup>
          )}
          <thead>
            <tr>
              {pick && (
                <th scope="col" className={cn(top, line, "left-0 z-30 w-10 min-w-10 px-0! border-r-0!")}>
                  <span className="grid place-items-center"><Checkbox aria-label="Pick every row" checked={all ? true : seen.some((r) => picked.has(r.id)) ? "indeterminate" : false} onCheckedChange={() => setPicked(all ? new Set() : new Set(seen.map((r) => r.id)))} /></span>
                </th>
              )}
              {shown.map((c, i) => {
                const now = sort?.key === c.key;
                const Arrow = sort?.desc ? ArrowDown : ArrowUp;
                const text = <span className="truncate">{c.label}</span>;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    data-key={c.key}
                    data-pin={i < pins || undefined}
                    aria-sort={now && c.sort ? (sort?.desc ? "descending" : "ascending") : undefined}
                    onPointerDown={startDrag(c.key)}
                    style={i < pins ? PLACE[i] : undefined}
                    className={cn(top, line, "group/head touch-pan-x whitespace-nowrap select-none", !drag && "cursor-grab", stick(i, pins, "z-30", "z-20"), !widths && c.key === wide && "w-full", drag?.key === c.key && "opacity-40")}
                  >
                    <span className={cn("flex items-center gap-1", c.align === "right" && "justify-end")}>
                      {c.sort ? (
                        <button type="button" onClick={() => sortBy(c.key)} className={cn("focus-ring flex min-w-0 items-center gap-1 rounded-chip transition-colors hover:text-ink", now && "text-ink")}>
                          {text}
                          {now && <Arrow aria-hidden className="size-3.5 shrink-0" strokeWidth={1.75} />}
                        </button>
                      ) : text}
                      {c.help && <span data-still className="shrink-0"><InfoTip title={`About ${c.label.toLowerCase()}`} body={c.help} /></span>}
                    </span>
                    {/* On top of the name's far end, so it takes no room of its own. Only the button itself can be clicked. */}
                    <span data-still className={cn("pointer-events-none absolute inset-y-px z-1 flex items-center opacity-0 transition-opacity group-hover/head:opacity-100 focus-within:opacity-100 has-data-[state=open]:opacity-100 pointer-coarse:opacity-100", c.align === "right" ? "left-0 bg-linear-to-l from-transparent to-raised to-35% pr-3 pl-1" : "right-1 bg-linear-to-r from-transparent to-raised to-35% pl-3")}>
                      <Menu align={c.align === "right" ? "start" : "end"} trigger={<button type="button" aria-label={`${c.label}: sort, move or hide`} className="focus-ring pointer-events-auto grid size-6 cursor-pointer place-items-center rounded-chip text-ink-3 transition-colors hover:bg-hover hover:text-ink data-[state=open]:bg-selected data-[state=open]:text-ink"><ChevronDown aria-hidden className="size-3.5" strokeWidth={1.75} /></button>} items={menuOf(c, i)} />
                    </span>
                    <span data-still aria-hidden title="Drag to resize, double-click to fit" onPointerDown={startSize(c.key)} onDoubleClick={() => fit(c.key)} className="absolute inset-y-0 -right-1 z-2 w-2 cursor-col-resize touch-none after:absolute after:inset-y-0 after:left-[3px] after:w-0.5 after:bg-accent after:opacity-0 after:transition-opacity hover:after:opacity-100 active:after:opacity-100" />
                  </th>
                );
              })}
              {widths && <th aria-hidden className={cn(top, line, "z-20 px-0!")} />}
              <th scope="col" className={cn(top, "right-0 z-30 w-10 min-w-10 border-b border-line px-0!", END)}>
                <span className="grid place-items-center"><Menu trigger={<IconButton icon={Settings2} label={`Arrange ${name.toLowerCase()}`} title="Columns, grouping and download" />} items={settings} /></span>
              </th>
            </tr>
          </thead>
          {groups.map((g) => (
            <tbody key={g.key} onClick={clicked}>
              {group && <GroupRow column={group} rows={g.rows} across={across} folded={closed.has(g.key)} sums={columns.filter((c) => c.sum)} onFold={() => setClosed((was) => { const next = new Set(was); if (!next.delete(g.key)) next.add(g.key); return next; })} />}
              {!(group && closed.has(g.key)) && g.rows.map((r) => <Row key={r.id} row={r} columns={shown} pins={pins} pick={pick} picked={picked.has(r.id)} current={at === r.id} height={height} line={line} filler={!!widths} sized={!!widths} onCopy={copy} onOpen={open} linkOf={linkOf} />)}
            </tbody>
          ))}
        </table>
      </ScrollArea>

      {chosen.length > 0 && <Picked rows={chosen} columns={columns} onCopy={() => copy(chosen.filter((r) => seen.includes(r)))} onDownload={() => download(chosen.filter((r) => seen.includes(r)))} onClear={() => setPicked(new Set())} />}
      <span role="status" className="sr-only">{said}</span>
      {drag && createPortal(<Carried text={byKey.get(drag.key)!.label} x={drag.x} y={drag.y} line={drag.line} box={drag.box} />, document.body)}
    </div>
  );
}

/* Pinned columns start where the ones before them end. The widths are measured, so this is a variable for each. */
const PLACE: CSSProperties[] = Array.from({ length: 24 }, (_, i) => ({ left: `var(--pin-${i})` }));
/** Says on the element which sides have columns out of sight, so the fixed ones can show an edge there. */
const scrolled = (el: HTMLElement) => {
  el.toggleAttribute("data-aside", el.scrollLeft > 0);
  el.toggleAttribute("data-more", el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
};
const END = "group-data-more/table:shadow-[-4px_0_6px_-4px_rgb(0_0_0/0.14),-1px_0_0_var(--color-line)]";
const stick = (i: number, pins: number, over: string, under: string) => cn(i < pins ? cn("sticky", over, i > 0 && "group-data-tight/table:left-auto!", i === pins - 1 && "group-data-aside/table:shadow-[4px_0_6px_-4px_rgb(0_0_0/0.14)]") : under);

type RowProps = { row: DataRow; columns: DataColumn[]; pins: number; pick: boolean; picked: boolean; current: boolean; height: string; line: string; filler: boolean; sized: boolean; onCopy: (rows: DataRow[]) => void; onOpen: (id: string, apart?: boolean) => void; linkOf: (id: string) => HTMLAnchorElement | undefined };

/* Dragging a column draws the table many times a second. The rows only follow when something in them changed. */
const Row = memo(function Row({ row, columns, pins, pick, picked, current, height, line, filler, sized, onCopy, onOpen, linkOf }: RowProps) {
  // Cells that stay put need a solid colour, or the others show through them.
  const back = cn(picked ? "bg-picked" : current ? "bg-hover" : "bg-raised group-hover/row:bg-hover");
  return (
    <tr data-id={row.id} aria-selected={pick ? picked : undefined} className={cn("group/row scroll-mt-10", row.href && "cursor-pointer")}>
      {pick && (
        <td className={cn("sticky left-0 z-10 border-b border-line", height, back, current && "shadow-[inset_2px_0_0_var(--color-accent)]")}>
          {/* Nothing else in the row reacts this close to the box. */}
          <span data-pick className="grid h-full cursor-pointer place-items-center"><Checkbox aria-label={`Pick ${row.name}`} checked={picked} /></span>
        </td>
      )}
      {columns.map((c, i) => (
        <td
          key={c.key}
          data-key={c.key}
          style={i < pins ? PLACE[i] : undefined}
          className={cn(line, height, back, "px-4 group-data-snug/table:px-3", i === 0 ? "text-ink" : "text-ink-2", c.align === "right" && "text-right tabular-nums", c.wrap ? "min-w-56 py-2" : "whitespace-nowrap", sized && "overflow-hidden text-ellipsis", i === 0 && pins > 0 && "max-sm:max-w-44 max-sm:overflow-hidden", stick(i, pins, "z-10", ""))}
        >
          {row.cells[c.key] ?? <span className="text-ink-4">–</span>}
        </td>
      ))}
      {filler && <td aria-hidden className={cn(line, back)} />}
      <td className={cn("sticky right-0 z-10 w-10 border-b border-line", END, back)}>
        <span className="grid place-items-center opacity-0 transition-opacity group-hover/row:opacity-100 focus-within:opacity-100 has-data-[state=open]:opacity-100 pointer-coarse:opacity-100">
          <Menu
            trigger={<IconButton icon={Ellipsis} label={`Actions for ${row.name}`} />}
            items={[
              ...(row.href
                ? ([
                    { label: "Open", icon: SquareArrowOutUpRight, onSelect: () => onOpen(row.id) },
                    { label: "Open in a new tab", icon: ExternalLink, onSelect: () => onOpen(row.id, true) },
                    { label: "Copy link", icon: Link2, onSelect: () => void navigator.clipboard.writeText(linkOf(row.id)?.href ?? "").then(() => toast("Link copied"), () => toast("The browser did not allow copying")) },
                    "divider",
                  ] as MenuItem[])
                : []),
              { label: "Copy row", icon: Copy, onSelect: () => onCopy([row]) },
            ]}
          />
        </span>
      </td>
    </tr>
  );
}, (a, b) => a.row === b.row && a.columns === b.columns && a.pins === b.pins && a.picked === b.picked && a.current === b.current && a.height === b.height && a.filler === b.filler);

const add = (rows: DataRow[], c: DataColumn) => rows.reduce((a, r) => a + (Number(r.values?.[c.key]) || 0), 0);
const total = (rows: DataRow[], c: DataColumn) => new Intl.NumberFormat("en-US", c.sum).format(add(rows, c));

function GroupRow({ column, rows, across, folded, sums, onFold }: { column: DataColumn; rows: DataRow[]; across: number; folded: boolean; sums: DataColumn[]; onFold: () => void }) {
  return (
    <tr>
      <td colSpan={across} className="h-9 border-b border-line bg-canvas p-0">
        <span className="sticky left-0 inline-flex items-center gap-3 pr-4 pl-2">
          <button type="button" aria-expanded={!folded} onClick={onFold} className="focus-ring flex h-7 items-center gap-2 rounded-control px-2 text-ink hover:bg-hover">
            <ChevronRight aria-hidden className={cn("size-3.5 text-ink-3 transition-transform", !folded && "rotate-90")} strokeWidth={1.75} />
            {rows[0].values?.[column.key] ?? `No ${column.label.toLowerCase()}`}
            <span className="tabular-nums text-ink-3">{rows.length}</span>
          </button>
          {sums.map((c) => <span key={c.key} className="type-small text-ink-3">{c.label} <span className="tabular-nums text-ink-2">{total(rows, c)}</span></span>)}
        </span>
      </td>
    </tr>
  );
}

/** What can be done with the picked rows, and what they add up to. */
function Picked({ rows, columns, onCopy, onDownload, onClear }: { rows: DataRow[]; columns: DataColumn[]; onCopy: () => void; onDownload: () => void; onClear: () => void }) {
  return (
    <div className="pointer-events-none absolute inset-x-3 bottom-3 z-40 flex justify-center">
      <div role="toolbar" aria-label="Picked rows" className="pointer-events-auto flex max-w-full animate-pop items-center gap-1 overflow-x-auto rounded-panel bg-pop p-1.5 shadow-pop type-control whitespace-nowrap [scrollbar-width:none]">
        <span className="px-2 tabular-nums text-ink">{rows.length.toLocaleString("en-US")} picked</span>
        {columns.filter((c) => c.sum).map((c) => <span key={c.key} className="border-l border-line px-3 text-ink-3 max-sm:hidden">{c.label} <span className="tabular-nums text-ink">{total(rows, c)}</span></span>)}
        <Button variant="ghost" icon={Copy} onClick={onCopy}>Copy</Button>
        <Button variant="ghost" icon={Download} onClick={onDownload}>Download</Button>
        <Button variant="ghost" icon={X} onClick={onClear}>Clear <Kbd>esc</Kbd></Button>
      </div>
    </div>
  );
}

/** The column being dragged, and the line where it would land. */
function Carried({ text, x, y, line, box }: { text: string; x: number; y: number; line: number; box: DOMRect }) {
  return (
    <>
      <span aria-hidden style={{ left: line - 1, top: box.top, height: box.height }} className="pointer-events-none fixed z-overlay w-0.5 rounded-full bg-accent" />
      <span aria-hidden style={{ transform: `translate(${x + 10}px, ${y + 8}px)` }} className="pointer-events-none fixed top-0 left-0 z-overlay flex h-7 items-center rounded-control bg-pop px-2.5 type-control text-ink shadow-pop">{text}</span>
    </>
  );
}

/** The words in a cell, without what is only there to look at. */
function textOf(cell?: Element | null) {
  if (!cell) return "";
  const walk = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
  const words: string[] = [];
  while (walk.nextNode()) {
    // Only what is hidden inside the cell: an open menu hides the whole page around it.
    const hidden = walk.currentNode.parentElement!.closest("[aria-hidden=true], .sr-only, [data-still]");
    if (!hidden || !cell.contains(hidden)) words.push(walk.currentNode.textContent!.trim());
  }
  const text = words.filter(Boolean).join(" ").replace(/\s+/g, " ");
  return text === "–" ? "" : text;
}
