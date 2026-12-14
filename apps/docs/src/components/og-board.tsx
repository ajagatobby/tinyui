"use client";

import { Button, CheckCards, Score, SegmentedTabs, TaskList, type Task } from "@tinyui/react";
import { CreditCard, Plus } from "lucide-react";

const none = () => {};
const TASKS: Task[] = [
  { id: "1", label: "Design the sign-up page", note: "Today" },
  { id: "2", label: "Add a search", note: "Thu" },
  { id: "3", label: "Invite the team", note: "Fri" },
  { id: "4", label: "Pick the colours", done: true },
  { id: "5", label: "Set up the project", done: true },
];

/** The grid of the components page with the real components in it. They are zoomed because chat apps show this at about a
 * third of its size, where 13px text would be unreadable. */
export function OgBoard() {
  return (
    <div className="dark grid h-[630px] w-[1200px] grid-rows-[420px_210px] overflow-hidden bg-raised text-ink">
      <div className="grid grid-cols-[600px_600px] border-b border-line-strong">
        <div className="flex flex-col justify-between border-r border-line-strong p-14">
          <p className="flex items-center gap-3.5 text-[30px] leading-10 font-medium tracking-[-0.02em] text-ink-strong">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="" className="size-10 rounded-[10px]" />
            tinyui
          </p>
          <h1 className="-ml-1.5 font-display text-[88px] leading-[84px] font-medium tracking-[-0.05em] text-ink-strong" style={{ fontVariationSettings: '"opsz" 32' }}>
            React
            <br />
            components
          </h1>
        </div>
        <div className="flex flex-col justify-center px-10">
          <div className="[zoom:1.6]">
            <TaskList label="Tasks" tasks={TASKS} onToggle={none} />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[300px_300px_600px]">
        <div className="grid place-items-center border-r border-line-strong"><div className="[zoom:1.75]"><Button variant="primary" icon={Plus}>New project</Button></div></div>
        <div className="grid place-items-center border-r border-line-strong"><div className="type-control [zoom:2]"><Score value={99} /></div></div>
        <div className="flex items-center justify-between px-10">
          <div className="[zoom:1.55]"><CheckCards label="Tools" value={["checkout"]} onChange={none} className="w-[176px]" options={[{ value: "checkout", label: "Checkout", body: "Your pay page", icon: CreditCard }]} /></div>
          <div className="[zoom:1.55]"><SegmentedTabs label="View" value="board" onChange={none} options={[{ value: "list", label: "List" }, { value: "board", label: "Board" }]} /></div>
        </div>
      </div>
    </div>
  );
}
