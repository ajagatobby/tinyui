"use client";

import { ChartPanel, StackedColumns } from "@tinyui/react/charts";

export function Basic() {
  const data = [["Meta", 194, 56], ["TikTok", 128, 92], ["Google", 214, 86], ["Email", 170, 48], ["Direct", 74, 71], ["Other", 203, 64]].map(([label, a, b]) => ({ label: String(label), values: [Number(a) * 1000, Number(b) * 1000] }));
  return (
    <ChartPanel title="Sales and add-ons by source" table={{ head: ["Source", "Sales", "Add-ons"], rows: data.map((d) => [d.label, ...d.values]) }}>
      <StackedColumns series={[{ name: "Sales" }, { name: "Add-ons" }]} data={data} style={{ style: "currency", currency: "USD" }} height={250} />
    </ChartPanel>
  );
}
