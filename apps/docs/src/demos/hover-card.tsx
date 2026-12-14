"use client";

import { Avatar, Details, HoverCard } from "@tinyui/react";

export function Basic() {
  return (
    <p className="type-text text-ink-2">
      Paused by{" "}
      <HoverCard trigger={<button type="button" className="focus-ring rounded-[4px] font-medium text-ink underline decoration-ink-4 decoration-dotted underline-offset-4">Ines Moreau</button>}>
        <div className="flex items-center gap-2.5">
          <Avatar name="Ines Moreau" size="lg" />
          <div>
            <p className="type-control text-ink-strong">Ines Moreau</p>
            <p className="mt-0.5 type-small text-ink-3">Support lead</p>
          </div>
        </div>
        <div className="mt-2"><Details items={[{ label: "Local time", value: "16:42" }, { label: "Stores", value: "38" }]} /></div>
      </HoverCard>{" "}
      on 9 December
    </p>
  );
}
