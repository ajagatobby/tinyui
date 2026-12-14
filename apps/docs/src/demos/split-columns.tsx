"use client";

import { SegmentedTabs } from "@tinyui/react";
import { ChartPanel, SplitColumns } from "@tinyui/react/charts";
import { useState } from "react";

const MONTHS = {
  nov: [{ name: "Meta", value: 96000, used: 96000 }, { name: "Google", value: 84000, used: 71000 }, { name: "TikTok", value: 60000, used: 64800 }],
  dec: [{ name: "Meta", value: 120000, used: 86400 }, { name: "Google", value: 72000, used: 39600 }, { name: "TikTok", value: 48000, used: 12000 }],
};

export function Basic() {
  const [month, setMonth] = useState<keyof typeof MONTHS>("dec");
  return (
    <ChartPanel
      title="Ad budget"
      figure="$240K"
      figureNote="for the month"
      actions={<SegmentedTabs label="Month" value={month} onChange={setMonth} options={[{ value: "nov", label: "November" }, { value: "dec", label: "December" }]} />}
      table={{ head: ["Channel", "Budget", "Spent"], rows: MONTHS[month].map((p) => [p.name, `$${p.value.toLocaleString("en-US")}`, `$${p.used.toLocaleString("en-US")}`]) }}
    >
      <SplitColumns parts={MONTHS[month]} usedLabel="Spent" style={{ style: "currency", currency: "USD" }} />
    </ChartPanel>
  );
}
