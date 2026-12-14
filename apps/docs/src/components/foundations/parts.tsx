"use client";

import { cn, DENSITIES, SegmentedTabs, Swap, type DensityValue } from "@tinyui/react";
import { Check, Copy } from "lucide-react";
import { createContext, useContext, useState, type ReactNode } from "react";
import { useMeasure } from "./measure";

/** The name is what you type, and a click copies it. */
export function Name({ children }: { children: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(children);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
      className="group/name focus-ring -mx-1 inline-flex items-center gap-1.5 rounded-chip px-1 type-code text-ink-strong"
    >
      <span className="whitespace-nowrap">{children}</span>
      <Swap id={done ? "done" : "copy"} className={cn("text-ink-3 transition-opacity group-hover/row:opacity-100 group-focus-visible/name:opacity-100 pointer-coarse:opacity-100", !done && "opacity-0")}>
        {done ? <Check aria-hidden className="size-3 text-good-ink" strokeWidth={2} /> : <Copy aria-hidden className="size-3" strokeWidth={1.75} />}
      </Swap>
      <span className="sr-only" aria-live="polite">{done ? "Copied" : ""}</span>
    </button>
  );
}

export function Group({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="type-title text-ink-strong">{title}</h2>
      {note && <p className="mt-1 max-w-2xl type-text text-ink-2">{note}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}
export const Rows = ({ children, className }: { children: ReactNode; className?: string }) => <ul className={cn("divide-y divide-line rounded-panel border border-line", className)}>{children}</ul>;

const Dense = createContext<DensityValue | undefined>(undefined);
/** Shows what is inside in another density. Only the examples change, not the page. */
export function WithDensity({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<DensityValue>("compact");
  return (
    <Dense value={value}>
      <SegmentedTabs label="Density of the examples" options={DENSITIES} value={value} onChange={setValue} className="justify-self-start" />
      {children}
    </Dense>
  );
}
export const useShownDensity = () => useContext(Dense);

const COLUMNS = { none: "", small: "grid-cols-[40px_minmax(0,1fr)]", wide: "sm:grid-cols-[168px_minmax(0,1fr)]", above: "" };

/** One thing with its name, when to use it, and its value, measured from the example itself. A second line of `read` is
 * a note on the value. `code` is for a long one: it goes under the rest. `probe` is a class to
 * measure when there is no example. `onActive` runs when someone points at the row or comes to it with the keyboard. */
export function Row({ name, use, value, read, example, code, column = example ? "small" : "none", onActive, active, probe }: { name: string; use: string; value?: string; read?: (el: HTMLElement) => string; example?: ReactNode; code?: boolean; column?: keyof typeof COLUMNS; onActive?: (touch: boolean) => void; probe?: string; active?: boolean }) {
  const [box, measured] = useMeasure(read ?? (() => ""));
  const density = useShownDensity();
  const [main, note] = (value ?? measured).split("\n");
  return (
    <li onPointerEnter={(e) => onActive?.(e.pointerType === "touch")} onFocus={(e) => e.target.matches(":focus-visible") && onActive?.(false)} className={cn("group/row grid items-center gap-x-4 gap-y-3 px-4 py-3 transition-colors first:rounded-t-panel last:rounded-b-panel", COLUMNS[column], active && "bg-hover")}>
      {probe !== undefined && <span ref={box} className="hidden"><span className={probe} /></span>}
      {example && <div ref={box} data-density={density} className="flex min-w-0">{example}</div>}
      <div className={cn("flex min-w-0 flex-col justify-between gap-x-6 gap-y-1", !code && "sm:flex-row sm:items-center")}>
        <div className="min-w-0 sm:max-w-[44ch]">
          <Name>{name}</Name>
          <p className="mt-0.5 type-text text-ink-2">{use}</p>
        </div>
        {code && <p className="type-code font-normal! text-ink-3">{measured}</p>}
        {!code && (main || note) && (
          <p className="shrink-0 type-small text-ink tabular-nums sm:text-right">
            {main}
            {note && <span className="block text-ink-3">{note}</span>}
          </p>
        )}
      </div>
    </li>
  );
}

/** Rules without a name to copy. */
export const Rules = ({ items }: { items: string[] }) => <ul className="grid max-w-2xl list-disc gap-1 pl-4 type-text text-ink-2 marker:text-ink-4">{items.map((r) => <li key={r}>{r}</li>)}</ul>;

/** Where an example gets room to itself. */
export const Stage = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cn("grid place-items-center rounded-panel border border-line bg-canvas p-6 md:p-8", className)}>{children}</div>;
