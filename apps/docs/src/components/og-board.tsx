"use client";

import { Avatar, Badge, Button, CodeInput, ColorPicker, RadioGroup, SegmentedTabs, SettingRow, Status, Switch, TaskList, type Hue } from "@tinyui/react";
import { DayDial } from "@tinyui/react/charts";
import type { ReactNode } from "react";

const none = () => {};
const VISITS = Array.from({ length: 96 }, (_, i) => Math.max(1, Math.round(Math.exp(-((i / 4 - 12.5) ** 2) / 5) * 9 + Math.exp(-((i / 4 - 20) ** 2) / 7) * 19 + ((i * 7) % 5))));
const WORK: [title: string, area: string, hue: Hue, who: string][] = [["Sign-up page", "Design", 3, "Lena Vogt"], ["Faster search", "Build", 6, "Sam Reyes"]];

const Card = ({ title, children }: { title?: string; children: ReactNode }) => (
  <div className="rounded-dialog border border-line bg-pop p-5">
    {title && <p className="mb-4 type-control text-ink">{title}</p>}
    {children}
  </div>
);

/** The two columns of cards. */
export function OgCards() {
  return (
    <div className="flex gap-4">
      <div className="-mt-20 grid w-66 grid-cols-1 content-start [zoom:1.1] gap-4">
        <Card><ColorPicker label="Colour" value="#7c3aed" onChange={none} presets={["#7c3aed", "#1668d0", "#1f6f6a"].map((value) => ({ name: value, value }))} /></Card>
        <Card title="Pottery for two">
          <SegmentedTabs fill label="Day" value="17" onChange={none} options={["16", "17", "18"].map((value) => ({ value, label: `${value} Dec` }))} />
          <RadioGroup label="Time" value="14:00" onChange={none} className="my-4" options={["10:00", "14:00"].map((value) => ({ value, label: value }))} />
          <Button variant="primary" size="lg" className="w-full">Book</Button>
        </Card>
        <Card title="Tell me about">{["New messages", "Mentions"].map((t) => <SettingRow key={t} title={t}><Switch aria-label={t} checked /></SettingRow>)}</Card>
      </div>
      <div className="-mt-13 grid w-66 grid-cols-1 content-start [zoom:1.1] gap-4">
        <div className="rounded-dialog border border-line bg-pop p-3">
          <p className="mb-2 px-1 type-control text-ink"><Status tone="fair">Doing</Status></p>
          <div className="grid gap-2">
            {WORK.map(([title, area, hue, who]) => (
              <div key={title} className="rounded-control border border-line bg-raised p-2.5">
                <p className="type-control text-ink">{title}</p>
                <p className="mt-3 flex items-center justify-between"><Badge hue={hue}>{area}</Badge><Avatar size="sm" name={who} /></p>
              </div>
            ))}
          </div>
        </div>
        <Card title="Visits today"><div className="-mx-2 -my-3"><DayDial label="Visits" values={VISITS} /></div></Card>
        <Card title="Before you open"><TaskList label="Tasks" onToggle={none} tasks={[{ id: "1", label: "Invite the team" }, { id: "2", label: "Pick the colours" }]} /></Card>
        <Card><CodeInput value="418" onChange={none} /></Card>
      </div>
    </div>
  );
}

/** What a shared link shows: the headline, and real components running off the top and the bottom. They are zoomed because chat
 * apps show this at about a third of its size, where 13px text would be unreadable. */
export function OgBoard() {
  return (
    <div className="dark relative h-[630px] w-[1200px] overflow-hidden bg-canvas text-ink">
      <div className="absolute inset-y-0 left-16 flex w-[510px] flex-col justify-between py-16">
        <p className="flex items-center gap-4 text-[34px] leading-10 font-medium tracking-[-0.02em] text-ink-strong">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.svg" alt="" className="size-13" />
          tinyui
        </p>
        <div>
          <h1 className="-ml-1 font-display text-[88px] leading-[88px] font-medium tracking-[-0.04em] text-ink-strong" style={{ fontVariationSettings: '"opsz" 32' }}>Premium UI for your AI agent</h1>
          <p className="mt-7 text-[28px] leading-9 tracking-[-0.01em] text-ink-2">100+ components and blocks.<br />Free and open source.</p>
        </div>
      </div>
      <div className="absolute top-0 right-10"><OgCards /></div>
    </div>
  );
}
