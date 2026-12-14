"use client";

import { Archive, Bell, Check, ChevronDown, ChevronRight, CircleAlert, CircleCheck, Copy, Download, Ellipsis, Eye, Inbox, Info, Pencil, Plus, Search, Settings, Trash2, TriangleAlert, Upload, X, type LucideIcon } from "lucide-react";
import { ICON_COLOURS, ICON_SIZES } from "./tokens";
import { Group, Name, Row, Rows, Rules } from "./parts";

const AT = [ChevronRight, Plus, Search, Bell, Inbox];
const MEANING: [LucideIcon, string, string][] = [
  [Search, "Search", "Find something"],
  [Plus, "Plus", "Add"],
  [Pencil, "Pencil", "Change"],
  [Copy, "Copy", "Copy"],
  [Download, "Download", "Save to this device"],
  [Upload, "Upload", "Send a file"],
  [Archive, "Archive", "Put away, can come back"],
  [Trash2, "Trash2", "Delete for good"],
  [X, "X", "Close, or take away"],
  [Check, "Check", "Done, or picked"],
  [Ellipsis, "Ellipsis", "More to do here"],
  [Settings, "Settings", "Settings"],
  [ChevronDown, "ChevronDown", "Opens below"],
  [Eye, "Eye", "Show"],
  [Info, "Info", "Explains something"],
  [CircleCheck, "CircleCheck", "It worked"],
  [TriangleAlert, "TriangleAlert", "Careful"],
  [CircleAlert, "CircleAlert", "It went wrong"],
];

export const IconsPage = () => (
  <>
    <Group title="Sizes" note="The line is 1.75. Small arrows and ticks get 2 and the biggest size gets 1.5, so they all look equally heavy.">
      <Rows>
        {ICON_SIZES.map((s, i) => {
          const Icon = AT[i];
          return <Row key={s.name} {...s} read={(el) => `${Math.round(el.getBoundingClientRect().width * 10) / 10}px\nline ${el.getAttribute("stroke-width")}`} example={<Icon aria-hidden className={`${s.name} text-ink`} strokeWidth={i ? (i === 4 ? 1.5 : 1.75) : 2} />} />;
        })}
      </Rows>
    </Group>
    <Group title="Colour">
      <Rows>{ICON_COLOURS.map((c, i) => <Row key={c.name} {...c} example={i === 2 ? <TriangleAlert aria-hidden className={`size-4 ${c.name}`} strokeWidth={1.75} /> : <Bell aria-hidden className={`size-4 ${c.name}`} strokeWidth={1.75} />} />)}</Rows>
    </Group>
    <Group title="One icon, one meaning" note="Use the same icon for the same thing on every screen. These are the ones the components use or leave room for.">
      <ul className="grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {MEANING.map(([Icon, name, use]) => (
          <li key={name} className="group/row flex items-center gap-4 bg-raised px-4 py-3">
            <Icon aria-hidden className="size-4 shrink-0 text-ink" strokeWidth={1.75} />
            <div className="min-w-0"><Name>{name}</Name><p className="type-text text-ink-2">{use}</p></div>
          </li>
        ))}
      </ul>
    </Group>
    <Group title="Rules">
      <Rules items={["An icon helps people find a word again. It does not replace the word, unless everyone knows it: search, close, more.", "A button with only an icon needs a label. IconButton asks for one.", "Do not mix in icons from another set. Logos are the exception."]} />
    </Group>
  </>
);
