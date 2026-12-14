"use client";

import { useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import { cn } from "./cn.ts";
import { RollingNumber } from "./motion.tsx";
import { ScrollArea } from "./scroll-area.tsx";

/* ---------- Cell grid ---------- a small spreadsheet, for numbers people fill in by the dozen. Type to replace, Enter to
 * edit, Escape to take it back, Tab to the next. Drag or hold Shift for several cells: they can be copied to and pasted
 * from a real spreadsheet, and the line below adds them up. To read and sort rows, use DataTable. */
export type CellColumn = { key: string; title: string; number?: boolean; width?: number; readOnly?: boolean; format?: Intl.NumberFormatOptions };
export type CellRow = Record<string, string | number>;
type Spot = [row: number, column: number];

const within = (n: number, count: number) => Math.min(count - 1, Math.max(0, n));
const full = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

export function CellGrid({ columns, rows, onChange, label, className }: { columns: CellColumn[]; rows: CellRow[]; onChange: (rows: CellRow[]) => void; label: string; className?: string }) {
  const grid = useRef<HTMLTableElement>(null);
  const [at, setAt] = useState<Spot>([0, 0]);
  const [to, setTo] = useState<Spot>([0, 0]); // the other corner of what is picked
  const [draft, setDraft] = useState<string | null>(null);
  const drag = useRef(false);
  const [r0, r1] = [Math.min(at[0], to[0]), Math.max(at[0], to[0])];
  const [c0, c1] = [Math.min(at[1], to[1]), Math.max(at[1], to[1])];
  const several = r0 !== r1 || c0 !== c1;

  const pick = (next: Spot, keep = false) => {
    const spot: Spot = [within(next[0], rows.length), within(next[1], columns.length)];
    if (!keep) setAt(spot);
    setTo(spot);
    grid.current?.querySelector(`[data-at="${spot.join()}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };
  /** Writes a block of text, starting at a cell. What does not fit a number column is left out. */
  const write = (from: Spot, block: string[][]) => {
    onChange(rows.map((row, r) => {
      const line = block[r - from[0]];
      if (!line) return row;
      const next = { ...row };
      line.forEach((text, i) => {
        const col = columns[from[1] + i];
        if (!col || col.readOnly) return;
        if (!col.number) next[col.key] = text.trim();
        else if (text.trim() === "") next[col.key] = "";
        else {
          const n = Number(text.replace(/[^\d.-]/g, ""));
          if (/\d/.test(text) && Number.isFinite(n)) next[col.key] = n;
        }
      });
      return next;
    }));
  };
  const edit = (text?: string) => !columns[at[1]].readOnly && setDraft(text ?? String(rows[at[0]][columns[at[1]].key] ?? ""));
  const commit = (by?: Spot) => {
    if (draft !== null) write(at, [[draft]]);
    setDraft(null);
    grid.current?.focus();
    pick(by ? [at[0] + by[0], at[1] + by[1]] : at);
  };

  const key = (e: KeyboardEvent) => {
    if (draft !== null) {
      if (e.key === "Enter") commit([e.shiftKey ? -1 : 1, 0]);
      else if (e.key === "Tab") commit([0, e.shiftKey ? -1 : 1]);
      else if (e.key === "Escape") {
        setDraft(null);
        grid.current?.focus();
      } else return;
      e.preventDefault();
      return;
    }
    const step = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (step) {
      // With ⌘, all the way.
      const far = e.metaKey || e.ctrlKey ? 1e6 : 1;
      const from = e.shiftKey ? to : at;
      pick([from[0] + step[0] * far, from[1] + step[1] * far], e.shiftKey);
    } else if (e.key === "Tab") {
      const next = at[1] + (e.shiftKey ? -1 : 1);
      if (next < 0 || next >= columns.length) return; // out of the grid, so nobody gets stuck in it
      pick([at[0], next]);
    } else if (e.key === "Enter" || e.key === "F2") edit();
    else if (e.key === "Backspace" || e.key === "Delete") write([r0, c0], Array.from({ length: r1 - r0 + 1 }, () => Array(c1 - c0 + 1).fill("")));
    else if ((e.metaKey || e.ctrlKey) && e.key === "a") {
      setAt([0, 0]);
      setTo([rows.length - 1, columns.length - 1]);
    } else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) edit(e.key);
    else return;
    e.preventDefault();
  };
  const copy = (e: ClipboardEvent) => {
    if (draft !== null) return;
    e.preventDefault();
    e.clipboardData.setData("text/plain", rows.slice(r0, r1 + 1).map((row) => columns.slice(c0, c1 + 1).map((c) => row[c.key] ?? "").join("\t")).join("\n"));
  };
  const paste = (e: ClipboardEvent) => {
    if (draft !== null) return;
    e.preventDefault();
    const block = e.clipboardData.getData("text/plain").replace(/\r?\n$/, "").split(/\r?\n/).map((l) => l.split("\t"));
    write([r0, c0], block);
    setAt([r0, c0]);
    setTo([within(r0 + block.length - 1, rows.length), within(c0 + Math.max(...block.map((l) => l.length)) - 1, columns.length)]);
  };

  const numbers = rows.slice(r0, r1 + 1).flatMap((row) => columns.slice(c0, c1 + 1).map((c) => row[c.key])).filter((v) => typeof v === "number");
  const sum = numbers.reduce((a, b) => a + b, 0);
  return (
    <div className={cn("overflow-hidden rounded-panel border border-line bg-raised", className)}>
      <ScrollArea start="calc(var(--spacing) * 8)">
        <table
          ref={grid}
          role="grid"
          tabIndex={0}
          aria-label={label}
          aria-multiselectable
          aria-activedescendant={draft === null ? `${label}-${to.join("-")}`.replace(/\s/g, "-") : undefined}
          onKeyDown={key}
          onCopy={copy}
          onPaste={paste}
          onPointerUp={() => (drag.current = false)}
          onPointerLeave={() => (drag.current = false)}
          className="group/grid w-full table-fixed border-separate border-spacing-0 type-control text-ink outline-none select-none"
        >
          <thead>
            <tr>
              <th aria-hidden className="h-8 w-10 border-r border-b border-line bg-canvas" />
              {columns.map((c, i) => <th key={c.key} scope="col" style={{ width: c.width ?? 120 }} className={cn("h-8 truncate border-b border-line px-3 font-medium not-last:border-r", c.number ? "text-right" : "text-left", i >= c0 && i <= c1 ? "bg-selected text-ink" : "bg-canvas text-ink-3")}>{c.title}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                <th scope="row" className={cn("h-8 border-r border-b border-line text-center type-axis tabular-nums in-[tr:last-child]:border-b-0", r >= r0 && r <= r1 ? "bg-selected text-ink" : "bg-canvas text-ink-3")}>{r + 1}</th>
                {columns.map((c, i) => {
                  const main = r === at[0] && i === at[1];
                  const picked = r >= r0 && r <= r1 && i >= c0 && i <= c1;
                  const v = row[c.key];
                  return (
                    <td
                      key={c.key}
                      id={`${label}-${r}-${i}`.replace(/\s/g, "-")}
                      data-at={`${r},${i}`}
                      aria-selected={picked}
                      aria-readonly={c.readOnly || undefined}
                      onPointerDown={(e) => {
                        if (draft !== null && main) return;
                        if (draft !== null) commit();
                        drag.current = true;
                        pick([r, i], e.shiftKey);
                      }}
                      onPointerEnter={() => drag.current && pick([r, i], true)}
                      onDoubleClick={() => edit()}
                      className={cn(
                        "relative h-8 cursor-cell truncate border-b border-line px-3 not-last:border-r in-[tr:last-child]:border-b-0",
                        c.number && "text-right tabular-nums",
                        c.readOnly && "text-ink-3",
                        picked && several && !main && "bg-picked",
                      )}
                    >
                      {typeof v === "number" && c.format ? new Intl.NumberFormat("en-US", c.format).format(v) : v}
                      {main && <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[3px] outline-2 -outline-offset-1 outline-line-strong group-focus/grid:outline-accent" />}
                      {main && draft !== null && (
                        // The grid keeps Tab and Enter, so this only has to take the text.
                        <input autoFocus aria-label={`${c.title}, row ${r + 1}`} value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={() => { if (draft !== null) write(at, [[draft]]); setDraft(null); }} className={cn("absolute inset-0 z-1 rounded-[3px] bg-pop px-3 outline-2 -outline-offset-1 outline-accent select-text", c.number && "text-right tabular-nums")} />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollArea>
      <div className="flex h-8 items-center justify-end gap-4 border-t border-line bg-canvas px-3 type-small text-ink-3">
        {numbers.length > 1 ? (
          <>
            <span>Cells <RollingNumber value={String(numbers.length)} className="text-ink" /></span>
            <span>Average <RollingNumber value={full.format(sum / numbers.length)} className="text-ink" /></span>
            <span>Sum <RollingNumber value={full.format(sum)} className="text-ink" /></span>
          </>
        ) : (
          <span className="mr-auto truncate"><span className="max-sm:hidden">Type to fill a cell. </span>Drag over several to add them up.</span>
        )}
      </div>
    </div>
  );
}
