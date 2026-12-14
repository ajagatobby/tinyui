"use client";

import { Button, Checkbox, CopyButton, SegmentedTabs, Slider, Switch } from "@tinyui/react";
import { useState, type CSSProperties } from "react";
import { contrast } from "./measure";

const COLOURS = [["Ink", ""], ["Teal", "#1f6f6a"], ["Blue", "#1668d0"], ["Rose", "#be2a5b"], ["Amber", "#f3bf3f"]] as const;
const CORNERS = [{ value: "1", label: "Sharp" }, { value: "8", label: "Default" }, { value: "14", label: "Round" }];

/** Pick a colour and a corner: the parts follow, and the code is what you would paste to get them. */
export function MakeItYours() {
  const [brand, setBrand] = useState<string>("#1f6f6a");
  const [corner, setCorner] = useState("8");
  const [amount, setAmount] = useState([60]);
  const r = Number(corner);
  const vars: [string, string][] = [
    ...(brand
      ? ([
          ["--color-solid", brand],
          ["--color-solid-hover", `color-mix(in oklab, ${brand} 85%, black)`],
          ["--color-on-ink", contrast(brand, "#ffffff") >= 4.5 ? "#ffffff" : "#171717"],
          ["--color-accent", brand],
        ] as [string, string][])
      : []),
    ...(r !== 8 ? ([["--radius-control", `${r}px`], ["--radius-inner", `${r - 1}px`], ["--radius-panel", `${Math.round(r * 1.5)}px`]] as [string, string][]) : []),
  ];
  const code = `@import "tailwindcss";\n@import "@tinyui/react/tokens.css";\n\n${vars.length ? `:root {\n${vars.map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}` : "/* Nothing to change. */"}`;
  return (
    <section aria-labelledby="yours" className="px-4 py-10 md:px-8 md:py-12">
      <h2 id="yours" className="type-page text-ink-strong">Make it yours</h2>
      <p className="mt-1.5 max-w-2xl type-text text-ink-2">Every colour, corner and shadow is a CSS variable. Set it again after the import and every component follows. Pick something and see.</p>
      <div className="mt-6 grid overflow-hidden rounded-panel border border-line lg:grid-cols-2">
        <div className="grid content-start bg-canvas max-lg:border-b max-lg:border-line lg:border-r lg:border-line">
          <div className="flex min-h-14 flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-line px-4 py-3">
            <div role="radiogroup" aria-label="Colour" className="flex gap-3">
              {COLOURS.map(([name, value]) => (
                <label key={name} style={{ background: value || "var(--color-solid)" }} className="focus-ring-within relative size-5 rounded-full has-checked:shadow-[0_0_0_2px_var(--color-canvas),0_0_0_4px_var(--color-ink-strong)]">
                  <input type="radio" name="foundation-brand" aria-label={name} checked={value === brand} onChange={() => setBrand(value)} className="absolute inset-0 cursor-pointer opacity-0" />
                </label>
              ))}
            </div>
            <SegmentedTabs label="Corners" options={CORNERS} value={corner} onChange={setCorner} />
          </div>
          <div style={Object.fromEntries(vars) as CSSProperties} className="grid place-items-center p-6 md:p-8">
            <div className="grid w-full max-w-72 gap-5 rounded-panel border border-line bg-raised p-5 [--color-track:color-mix(in_oklab,var(--color-ink)_8%,var(--color-raised))]">
              <label className="flex items-center justify-between type-control text-ink">Open for bookings<Switch defaultChecked /></label>
              <div><p className="mb-1 flex justify-between type-control text-ink">Minutes per class<span className="text-ink-3 tabular-nums">{amount[0]}</span></p><Slider label="Minutes per class" value={amount} onChange={setAmount} /></div>
              <label className="flex items-center gap-2.5 type-control text-ink"><Checkbox defaultChecked />Remind people the day before</label>
              <Button variant="primary" size="lg">Save the class</Button>
            </div>
          </div>
        </div>
        <div className="relative min-w-0">
          <CopyButton value={code} label="Copy the code" className="absolute! top-2 right-2 z-1 mr-0! bg-raised" />
          <pre tabIndex={0} aria-label="Code" className="focus-ring-in h-full overflow-x-auto rounded-r-panel p-4 pr-12 font-mono text-[12px] leading-5 text-ink-2">{code}</pre>
        </div>
      </div>
    </section>
  );
}
