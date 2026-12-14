"use client";

import { Button, cn, ConfirmDialog, toast } from "@tinyui/react";
import { useState } from "react";
import { LAYERS } from "./tokens";
import { Group, Row, Rows, Rules } from "./parts";

/* The layers as sheets of glass, seen from the side. The one you point at in the list lifts. */
function Stack({ at }: { at: number }) {
  return (
    <div aria-hidden className="grid h-full min-h-90 place-items-center overflow-hidden rounded-panel border border-line bg-canvas [perspective:1400px]">
      <div className="relative size-44 [transform-style:preserve-3d] [transform:translateY(60px)_rotateX(58deg)_rotateZ(-42deg)]">
        {LAYERS.map((l, i) => {
          const level = LAYERS.length - 1 - i;
          return (
            <div key={l.name} style={{ transform: `translateZ(${level * 40 + (at === i ? 14 : 0)}px)` }} className={cn("absolute inset-0 flex items-end rounded-panel border p-3 type-code transition-[transform,background-color,border-color] duration-300 ease-move", at === i ? "border-accent bg-picked text-ink-strong" : "border-line-strong bg-raised/85 text-ink-3")}>{l.name}</div>
          );
        })}
      </div>
    </div>
  );
}

const zIndex = (name: string) => (el: HTMLElement) => {
  if (name !== "toast") return getComputedStyle(el).zIndex;
  const box = document.querySelector("[data-sonner-toaster]");
  return box ? getComputedStyle(box).zIndex : "On top of all";
};

export function LayersPage() {
  const [at, setAt] = useState(1);
  return (
    <>
      <Group title="From top to bottom">
        <div className="grid gap-4 lg:grid-cols-2">
          <Stack at={at} />
          <Rows>{LAYERS.map((l, i) => <Row key={l.name} {...l} column="none" onActive={() => setAt(i)} active={i === at} read={zIndex(l.name)} probe={l.name === "toast" ? "" : l.name} />)}</Rows>
        </div>
      </Group>
      <Group title="See them work" note="Open the dialog and the page goes under a shade. Confirm it, and the notice lands above everything.">
        <ConfirmDialog title="Cancel this class?" body="Four people booked it. They get their money back." action="Cancel class" onConfirm={() => toast("Class cancelled")} trigger={<Button>Open a dialog</Button>} />
      </Group>
      <Group title="Rules">
        <Rules items={["Do not pick a number. Use one of these names.", "ScrollArea keeps what is inside it on its own layer, so a header that stays in place never covers a menu.", "Whatever opens on top of the page is drawn at the end of the document, so nothing can cut it off."]} />
      </Group>
    </>
  );
}
