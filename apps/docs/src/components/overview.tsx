"use client";

import { Badge, Button, type DateRange, DateRangePicker, PanelGrid, ScrollArea, TopBar } from "@tinyui/react";
import { Stat } from "@tinyui/react/charts";
import { Download, LayoutDashboard } from "lucide-react";
import { useState } from "react";
import { Stacked } from "@/demos/area-chart";
import { Basic as Cohorts } from "@/demos/cohorts";
import { Basic as Donut } from "@/demos/donut";
import { Basic as Funnel } from "@/demos/funnel";
import { Basic as Heatmap } from "@/demos/heatmap";
import { Basic as Ranked } from "@/demos/ranked-bars";
import { Basic as Spread } from "@/demos/spread-columns";
import { Basic as Waterfall } from "@/demos/waterfall";

const back = (days: number) => () => ({ from: new Date(Date.now() - (days - 1) * 864e5), to: new Date() });

export function Overview() {
  const [range, setRange] = useState<DateRange>();
  return (
    <>
      <TopBar icon={LayoutDashboard} parent="Examples" title="Dashboard" badge={<span className="flex max-sm:hidden"><Badge>Sample data</Badge></span>}>
        <DateRangePicker label="Period" placeholder="All time" value={range} onChange={setRange} presets={[{ label: "Last 7 days", range: back(7) }, { label: "Last 30 days", range: back(30) }, { label: "Last 90 days", range: back(90) }]} />
        <span className="flex max-sm:hidden"><Button icon={Download}>Export</Button></span>
      </TopBar>
      <ScrollArea className="flex-1">
        {/* Each panel's section fills its cell. */}
        <PanelGrid className="border-b border-line md:grid-cols-2 xl:grid-cols-12">
          <div className="grid gap-px bg-line sm:grid-cols-2 md:col-span-2 xl:col-span-12 xl:grid-cols-4">
            <Stat label="Sales" value="$2.04M" change={12} note="from last week" values={[41, 44, 43, 49, 52, 50, 57, 61, 60, 68]} />
            <Stat label="Orders" value="12,480" change={8.2} note="from last week" values={[30, 33, 32, 38, 36, 41, 43, 42, 47, 50]} />
            <Stat label="Average order" value="$163" change={-2.1} note="from last week" values={[52, 51, 53, 50, 49, 50, 48, 47, 48, 46]} />
            <Stat label="Failed payments" value="1.8%" change={-0.6} goodWhen="down" note="from last week" values={[30, 29, 31, 27, 26, 27, 24, 22, 23, 20]} />
          </div>
          <div className="grid md:col-span-2 xl:col-span-8"><Stacked /></div>
          <div className="grid xl:col-span-4"><Ranked /></div>
          <div className="grid xl:col-span-5"><Spread /></div>
          <div className="grid xl:col-span-4"><Funnel /></div>
          <div className="grid xl:col-span-3"><Donut /></div>
          <div className="grid md:col-span-2 xl:col-span-7"><Waterfall /></div>
          <div className="grid md:col-span-2 xl:col-span-5"><Cohorts /></div>
          <div className="grid md:col-span-2 xl:col-span-12"><Heatmap /></div>
        </PanelGrid>
      </ScrollArea>
    </>
  );
}
