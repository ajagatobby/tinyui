"use client";

import { SegmentedTabs } from "@tinyui/react";
import { ChartPanel, ComboChart } from "@tinyui/react/charts";
import { useState } from "react";

const MONTHS = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const YEARS = {
  2025: [[42, 40], [38, 44], [51, 48], [57, 54], [71, 62], [88, 80]],
  2026: [[54, 50], [49, 55], [66, 60], [74, 68], [93, 78], [81, 98]],
};

export function Basic() {
  const [year, setYear] = useState<"2025" | "2026">("2026");
  const data = YEARS[year].map(([value, line], i) => ({ label: MONTHS[i], value: value * 1000, line: line * 1000 }));
  return (
    <ChartPanel title="Sales against the plan" actions={<SegmentedTabs label="Year" value={year} onChange={setYear} options={[{ value: "2025", label: "2025" }, { value: "2026", label: "2026" }]} />} table={{ head: ["Month", "Sales", "Plan"], rows: data.map((d) => [d.label, `$${d.value.toLocaleString("en-US")}`, `$${d.line.toLocaleString("en-US")}`]) }}>
      <ComboChart data={data} columns={{ name: "Sales" }} line={{ name: "Plan" }} style={{ style: "currency", currency: "USD" }} />
    </ChartPanel>
  );
}
