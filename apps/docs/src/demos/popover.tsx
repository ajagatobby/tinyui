"use client";

import { Button, Checkbox, Field, Fields, MultiSelect, Popover, PopoverClose, Slider } from "@tinyui/react";
import { ListFilter, Share2 } from "lucide-react";
import { useState } from "react";

export function Filters() {
  const [plans, setPlans] = useState<string[]>([]);
  const [score, setScore] = useState([0, 100]);
  return (
    <Popover
      title="Filter stores"
      trigger={<Button icon={ListFilter}>Filter</Button>}
    >
      <Fields>
        <Field label="Plan">{(p) => <MultiSelect {...p} size="lg" label="Plan" placeholder="Any plan" value={plans} onChange={setPlans} options={[{ value: "starter", label: "Starter" }, { value: "growth", label: "Growth" }, { value: "scale", label: "Scale" }]} />}</Field>
        <div>
          <p className="mb-1 flex justify-between type-control text-ink">Health<span className="tabular-nums text-ink-3">{score[0]} to {score[1]}</span></p>
          <Slider label="Health" value={score} onChange={setScore} />
        </div>
        <label className="flex items-center gap-2.5 type-control text-ink"><Checkbox />Only with unread changes</label>
      </Fields>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="ghost" onClick={() => { setPlans([]); setScore([0, 100]); }}>Reset</Button>
        <PopoverClose asChild><Button variant="primary">Show results</Button></PopoverClose>
      </div>
    </Popover>
  );
}

export function Sides() {
  return (["top", "right", "bottom", "left"] as const).map((side) => (
    <Popover key={side} label="About sides" side={side} align="center" width="w-56" trigger={<Button icon={Share2}>{side[0].toUpperCase() + side.slice(1)}</Button>}>
      <p className="type-text text-ink-2">It moves to another side when there is no room.</p>
    </Popover>
  ));
}
