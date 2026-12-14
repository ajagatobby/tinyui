"use client";

import { Button, cn, Field, Fields, Input, SegmentedTabs, Table, Td, Th, Tr } from "@tinyui/react";
import { Check } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { HEIGHTS, STEPS } from "./tokens";
import { Group, Row, Rows, useShownDensity, WithDensity } from "./parts";

/* A real form, and the room between its parts. The room is measured, not written down, so this shows what it is. */
type Box = { left: number; top: number; width: number; height: number };
const ROOM: { name: string; use: string; from: string; to: string; way: "x" | "y" | "edge" }[] = [
  { name: "p-5", use: "The edge of a dialog.", from: "", to: "[data-part=title]", way: "edge" },
  { name: "gap-6", use: "The title and the fields.", from: "[data-part=title]", to: "[data-part=fields]", way: "y" },
  { name: "mb-2", use: "A label and its field. Field does this.", from: "[data-part=fields] label", to: "[data-part=fields] label + span", way: "y" },
  { name: "gap-5", use: "One field and the next. Fields does this.", from: "[data-part=fields] label + span", to: "[data-part=fields] > div > :nth-child(2)", way: "y" },
  { name: "gap-6", use: "The fields and the buttons.", from: "[data-part=fields]", to: "[data-part=buttons]", way: "y" },
  { name: "gap-2", use: "Two buttons.", from: "[data-part=cancel]", to: "[data-part=save]", way: "x" },
  { name: "gap-1.5", use: "An icon and its label. Button does this.", from: "[data-part=save] svg", to: "[data-part=save] span", way: "x" },
];

function Anatomy() {
  const card = useRef<HTMLDivElement>(null);
  const [rooms, setRooms] = useState<Box[]>([]);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const root = card.current!;
    const look = new ResizeObserver(() => {
      const o = root.getBoundingClientRect();
      const rect = (q: string) => root.querySelector(q)!.getBoundingClientRect();
      setRooms(
        ROOM.map(({ from, to, way }) => {
          const b = rect(to);
          if (way === "edge") return { left: 0, top: 0, width: b.left - o.left, height: o.height }; // drawn all around
          const a = rect(from);
          if (way === "y") return { left: b.left - o.left, top: a.bottom - o.top, width: b.width, height: b.top - a.bottom };
          return { left: a.right - o.left, top: b.top - o.top, width: b.left - a.right, height: b.height };
        }),
      );
    });
    look.observe(root);
    return () => look.disconnect();
  }, []);
  return (
    <div className="grid overflow-hidden rounded-panel border border-line lg:grid-cols-2">
      <div className="grid place-items-center bg-canvas p-6 max-lg:border-b max-lg:border-line lg:border-r lg:border-line">
        <div data-density={useShownDensity()} className="w-full max-w-80">
          <div ref={card} inert className="relative grid gap-6 rounded-dialog bg-pop p-5 shadow-pop">
            <p data-part="title" className="type-title text-ink-strong">New client</p>
            <div data-part="fields"><Fields><Field label="Name">{(p) => <Input {...p} defaultValue="Ada Brandt" />}</Field><Field label="Email">{(p) => <Input {...p} defaultValue="ada@brandt.example" />}</Field></Fields></div>
            <div data-part="buttons" className="flex justify-end gap-2"><Button size="lg" data-part="cancel">Cancel</Button><Button size="lg" variant="primary" icon={Check} data-part="save"><span>Save</span></Button></div>
            {rooms.map((r, i) => (
              <span key={ROOM[i].use} aria-hidden style={ROOM[i].way === "edge" ? { inset: 0, borderWidth: r.width, borderRadius: "inherit" } : r} className={cn("absolute rounded-[1px] transition-colors", ROOM[i].way === "edge" ? (i === at ? "border-accent/45" : "border-accent/8") : i === at ? "bg-accent/45" : "bg-accent/12")}>
                {i === at && <span className={cn("absolute z-1 -translate-x-1/2 rounded-chip bg-solid px-1.5 py-0.5 type-small text-on-ink tabular-nums", ROOM[i].way === "x" ? "bottom-full left-1/2 mb-1" : ROOM[i].way === "y" ? "top-1/2 left-1/2 -translate-y-1/2" : "bottom-full left-1/2")}>{px(ROOM[i].way === "y" ? r.height : r.width)}</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
      <ul className="divide-y divide-line">{ROOM.map((r, i) => <Row key={r.use} name={r.name} use={r.use} value={rooms[i] && `${px(r.way === "y" ? rooms[i].height : rooms[i].width)}px`} onActive={() => setAt(i)} active={i === at} />)}</ul>
    </div>
  );
}
const px = (n: number) => Math.round(n * 10) / 10;

const tall = (pick?: string) => (el: HTMLElement) => `${px((pick ? el.querySelector(pick)! : el).getBoundingClientRect().height)}px`;
const table = (
  <div className="w-40 overflow-hidden rounded-panel border border-line">
    <Table label="Example"><thead><tr><Th>Class</Th></tr></thead><tbody><Tr><Td>Glazing</Td></Tr></tbody></Table>
  </div>
);
const THING: Record<string, [ReactNode, string?]> = {
  "h-6": [<Button key="a" size="sm">Reply</Button>],
  "h-7": [<SegmentedTabs key="b" label="Example" value="week" onChange={() => {}} options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }]} />],
  "h-8": [<Input key="c" aria-label="Example" className="w-40" defaultValue="Ada Brandt" />],
  "h-10": [table, "th"],
  "h-11": [table, "td"],
};

export const SpacingPage = () => (
  <WithDensity>
    <Group title="In a form" note="Point at a row to see where it is. These are real components, and the numbers are measured on them.">
      <Anatomy />
    </Group>
    <Group title="Steps" note="Use only these. If something needs a size in between, the grouping is usually what is wrong.">
      <Rows>{STEPS.map((s) => <Row key={s.name} {...s} read={(el) => `${px(el.getBoundingClientRect().width)}px`} example={<span aria-hidden className="h-5 rounded-[2px] bg-accent/45" style={{ width: `calc(var(--spacing) * ${s.name.slice(4)})` }} />} />)}</Rows>
    </Group>
    <Group title="Heights" note="Controls share a few heights, so anything in a row lines up by itself.">
      <Rows>{HEIGHTS.map((h) => <Row key={h.name} {...h} column="wide" example={<div inert className="contents">{THING[h.name][0]}</div>} read={(el) => tall(THING[h.name][1])(el.firstElementChild as HTMLElement)} />)}</Rows>
    </Group>
    <Group title="Density" note="One setting moves every step, height, text size and corner at once. Try it at the top of this page. Set it for the whole application with data-density on html, or for one part with Density.">
      <Rows>
        <Row name="compact" value="Default" use="Screens people work in all day: an inbox, a schedule, a dashboard." />
        <Row name="comfortable" use="Settings and longer forms." />
        <Row name="roomy" use="Screens people see once, like signing up or booking." />
      </Rows>
    </Group>
  </WithDensity>
);
