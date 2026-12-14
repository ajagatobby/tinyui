"use client";

import { Button, Checkbox, Input, SegmentedTabs, Switch } from "@tinyui/react";
import { useState, type CSSProperties } from "react";
import { RINGS } from "./tokens";
import { useMeasure } from "./measure";
import { Group, Row, Rows, Rules } from "./parts";

/** The ring of a class, from its rule in the stylesheet: it cannot be measured without taking the focus away. */
function ring(name: string) {
  const find = (rules: CSSRuleList, path: string): CSSStyleDeclaration | undefined => {
    for (const rule of rules) {
      const here = `${path} ${(rule as CSSStyleRule).selectorText ?? ""}`;
      if ("style" in rule && here.includes(":focus-visible") && new RegExp(`\\.${name}(?![\\w-])`).test(here) && (rule as CSSStyleRule).style.outlineOffset) return (rule as CSSStyleRule).style;
      const inside = "cssRules" in rule && find((rule as CSSGroupingRule).cssRules, here);
      if (inside) return inside;
    }
  };
  for (const sheet of document.styleSheets) {
    const style = find(sheet.cssRules, "");
    if (style) return style;
  }
}

function Ring({ name, use }: { name: string; use: string }) {
  const [box, value] = useMeasure(() => {
    const s = ring(name);
    return s ? `${s.outline.match(/[\d.]+px/)?.[0]}|${s.outlineOffset}` : "";
  });
  const [width, offset] = value.split("|");
  const style: CSSProperties = value ? { outline: `${width} solid var(--color-accent)`, outlineOffset: offset } : {};
  return <Row name={name} use={use} value={value && `${width} wide\n${parseFloat(offset) < 0 ? `${offset.slice(1)} inside` : `${offset} outside`}`} example={<span ref={box}><span className="block h-6 w-10 rounded-chip bg-field" style={style} /></span>} />;
}

/** Walk through it with the keyboard. What has the focus, and its ring, are read from the page. */
function TryIt() {
  const [now, setNow] = useState("");
  const [view, setView] = useState("week");
  return (
    <div
      onFocus={(e) => {
        const el = e.target as HTMLElement;
        if (!el.matches(":focus-visible")) return setNow("");
        const shown = [el, el.parentElement!].map((x) => getComputedStyle(x)).find((s) => s.outlineStyle === "solid"); // "auto" is the browser's own, on an input nobody sees
        setNow(`${el.getAttribute("aria-label") ?? (el.textContent || el.closest("label")?.textContent)}${shown ? `: ${shown.outlineWidth}, ${shown.outlineOffset} from its edge` : ""}`);
      }}
      onBlur={() => setNow("")}
      className="overflow-hidden rounded-panel border border-line"
    >
      <div className="flex flex-wrap items-center gap-x-5 gap-y-4 bg-canvas p-6">
        <Button variant="primary">Book this class</Button>
        <SegmentedTabs label="View" value={view} onChange={setView} options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }]} />
        <Input aria-label="Name" placeholder="Your name" className="max-w-40" />
        <span className="flex items-center gap-2.5 type-control text-ink"><Checkbox aria-label="Bring a friend" />Bring a friend</span>
        <span className="flex items-center gap-2.5 type-control text-ink"><Switch aria-label="Remind me" />Remind me</span>
      </div>
      <p aria-hidden className="border-t border-line px-4 py-3 type-control text-ink-3">{now || "Click here, then press Tab."}</p>
    </div>
  );
}

export const FocusPage = () => (
  <>
    <Group title="Try it" note="Press Tab to go on and Shift Tab to go back. Inside the tabs, use the arrow keys."><TryIt /></Group>
    <Group title="The ring"><Rows>{RINGS.map((r) => <Ring key={r.name} {...r} />)}</Rows></Group>
    <Group title="Rules">
      <Rules
        items={[
          "The ring shows for the keyboard. With a mouse or a finger it only shows in text fields, where you are about to type.",
          "A field with a mistake has a thin red outline, and the blue ring while you are in it.",
          "Never take a ring away without putting another one in its place.",
          "A dialog takes the focus when it opens and gives it back when it closes. Menus and sheets do too.",
          "Tab goes from one control to the next. Inside one, such as tabs, a menu or a board, the arrow keys do.",
        ]}
      />
    </Group>
  </>
);
