"use client";

import { Button, Menu, PanelGrid, SegmentedTabs, Slider } from "@tinyui/react";
import { useState } from "react";
import { CORNERS, SHADOWS } from "./tokens";
import { variable } from "./measure";
import { Group, Row, Rows, Rules, Stage, WithDensity } from "./parts";

const none = () => {};
const tabs = [{ value: "list", label: "List" }, { value: "board", label: "Board" }];

export const CornersPage = () => (
  <WithDensity>
    <Group title="Sizes">
      <Rows>
        {CORNERS.map((c) => (
          <Row key={c.name} {...c} read={(el) => (c.name === "rounded-full" ? "Half its height" : getComputedStyle(el).borderTopLeftRadius)} example={<span aria-hidden className={`size-10 border-[1.5px] border-ink-3 bg-field ${c.name}`} />} />
        ))}
      </Rows>
    </Group>
    <Group title="One inside another" note="Take the outer corner and subtract the gap. A tab with a 1px gap inside an 8px control is 7px, so the two curves run side by side.">
      <Stage><div inert className="[zoom:2.2]"><SegmentedTabs label="Example" options={tabs} value="list" onChange={none} /></div></Stage>
    </Group>
  </WithDensity>
);

function Handle() {
  const [value, setValue] = useState([40]);
  return <div className="w-full px-2"><Slider label="Example" value={value} onChange={setValue} /></div>;
}

export const ShadowsPage = () => {
  const real = [
    <SegmentedTabs key="t" label="Example" options={tabs} value="list" onChange={none} />,
    <Handle key="k" />,
    <div key="p" inert className="w-full rounded-panel bg-pop p-1 shadow-pop">{["Reply", "Move", "Archive"].map((w) => <p key={w} className="rounded-control px-2 py-1.5 type-control text-ink first:bg-selected">{w}</p>)}</div>,
  ];
  return (
    <>
      <Group title="Three of them">
        <Rows>{SHADOWS.map((s, i) => <Row key={s.name} {...s} code column="wide" read={() => variable(`--${s.name}`)} example={real[i]} />)}</Rows>
      </Group>
      <Group title="Without one" note="Panels lie on the page, so they share a line instead.">
        <Stage><PanelGrid className="w-full max-w-md overflow-hidden rounded-panel border border-line sm:grid-cols-2"><p className="bg-raised p-4 type-control text-ink">Next class</p><p className="bg-raised p-4 type-control text-ink">Waiting list</p></PanelGrid></Stage>
      </Group>
      <Group title="Rules">
        <Rules items={["A shadow says that something is in front. Do not use it to make a card stand out.", "In the dark a shadow hardly shows. What floats gets a lighter surface and a thin light outline there.", "Nothing changes its shadow under the pointer."]} />
        <div className="mt-4"><Menu trigger={<Button>Open a menu</Button>} items={[{ label: "Reply" }, { label: "Move" }, { label: "Archive" }]} /></div>
      </Group>
    </>
  );
};
