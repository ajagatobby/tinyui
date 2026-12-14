"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "./cn.ts";

/** A row that opens and closes what is under it. The sidebar's folding groups and branches are made of this.
 * A transition, not keyframes, so a second click halfway turns it around. While closed, the content is out of the tab
 * order, and the row takes over the highlight if the page you are on is inside. */
export function Fold({ row, trailing, quiet, defaultOpen = true, children }: { row: ReactNode; trailing?: ReactNode; quiet?: boolean; defaultOpen?: boolean; children: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div data-open={open} className="group/fold">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "group/row focus-ring flex h-7 w-full items-center gap-1.5 rounded-control px-2 text-left text-ink-3 hover:bg-hover hover:text-ink",
          "group-data-[open=false]/fold:group-has-[[aria-current=page]]/fold:bg-selected group-data-[open=false]/fold:group-has-[[aria-current=page]]/fold:text-ink",
          quiet ? "type-small" : "type-control",
        )}
      >
        {row}
        <span className={cn("flex shrink-0 items-center gap-1.5 type-small tabular-nums text-ink-3", quiet ? "-ml-0.5" : "ml-auto pl-2")}>
          {trailing}
          <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-200 ease-ui group-hover/row:text-ink", !open && "-rotate-90")} strokeWidth={1.75} />
        </span>
      </button>
      <div id={id} className={cn("grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-ui", open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr] opacity-0")}>
        {/* Clipped for the height, with room for the focus ring. */}
        <div className="-mx-1 min-h-0 overflow-hidden px-1">
          <div className="grid gap-px pt-px pb-0.5">{children}</div>
        </div>
      </div>
    </div>
  );
}
