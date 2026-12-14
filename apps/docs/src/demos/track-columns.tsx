"use client";

import { SegmentedTabs } from "@tinyui/react";
import { ChartPanel, TrackColumns } from "@tinyui/react/charts";
import { useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WEEKS = { now: [31, 38, 26, 44, 52, 60, 41], next: [18, 12, 22, 25, 39, 47, 20] };

export function Basic() {
  const [week, setWeek] = useState<keyof typeof WEEKS>("now");
  return (
    <ChartPanel title="Delivery slots taken" actions={<SegmentedTabs label="Week" value={week} onChange={setWeek} options={[{ value: "now", label: "This week" }, { value: "next", label: "Next week" }]} />}>
      <TrackColumns unit="slots" data={DAYS.map((label, i) => ({ label, value: WEEKS[week][i], max: 60 }))} />
    </ChartPanel>
  );
}
