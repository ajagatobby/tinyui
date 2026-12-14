"use client";

import { SegmentedTabs } from "@tinyui/react";
import { ChartPanel, StackedColumns } from "@tinyui/react/charts";
import { useState } from "react";

export function ChartChange() {
  const [week, setWeek] = useState("this");
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const values = week === "this" ? [[42, 9], [51, 12], [48, 16], [63, 14], [78, 22], [92, 31], [84, 27]] : [[61, 8], [44, 7], [39, 11], [52, 9], [60, 15], [71, 18], [58, 21]];
  return (
    <ChartPanel title="Sales and add-ons" actions={<SegmentedTabs label="Week" value={week} onChange={setWeek} options={[{ value: "last", label: "Last week" }, { value: "this", label: "This week" }]} />}>
      <StackedColumns series={[{ name: "Sales" }, { name: "Add-ons" }]} data={days.map((label, i) => ({ label, values: values[i].map((v) => v * 100) }))} style={{ style: "currency", currency: "USD" }} />
    </ChartPanel>
  );
}
