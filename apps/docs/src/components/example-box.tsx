"use client";

import { Button, CopyButton, Reveal, ScrollArea } from "@tinyui/react";
import { Code } from "lucide-react";
import { useState, type ReactNode } from "react";

/** One live example. `html` is the coloured source, made on the server. */
export function ExampleBox({ id, title, note, source, html, flush, children }: { id: string; title: string; note?: string; source: string; html: string; flush?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <section aria-labelledby={id} className="scroll-mt-4">
      <div className="mb-3 flex items-end justify-between gap-6">
        <div>
          <h2 id={id} className="type-control text-ink-strong">{title}</h2>
          {note && <p className="mt-0.5 max-w-xl type-text text-ink-3">{note}</p>}
        </div>
        <Button variant="ghost" icon={Code} aria-expanded={open} onClick={() => setOpen((v) => !v)} className="-mr-2">{open ? "Hide code" : "Code"}</Button>
      </div>
      <div className="rounded-panel border border-line-strong">
        {flush ? <div className="overflow-clip rounded-panel">{children}</div> : <div className="flex min-h-28 flex-wrap items-center justify-center gap-2 p-6">{children}</div>}
        <Reveal open={open} className="rounded-b-panel">
          <div className="relative rounded-b-panel border-t border-line-strong bg-canvas">
            <CopyButton value={source} label="Copy code" className="absolute! top-2 right-2 mr-0! bg-canvas" />
            <ScrollArea tabIndex={0} role="region" aria-label={`${title} code`} className="max-h-96" view="focus-ring p-4 font-mono text-[12px] leading-5 -outline-offset-2!" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
