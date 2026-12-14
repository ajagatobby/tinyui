"use client";

import { ChartPanel, GroupedColumns } from "@tinyui/react/charts";

export function Basic() {
  const data = [{ label: "Card", values: [94.1, 91.2] }, { label: "Apple Pay", values: [97.4, 96.8] }, { label: "Google Pay", values: [96.2, 93.1] }, { label: "PayPal", values: [92.8, 93.6] }];
  return (
    <ChartPanel title="Payments that went through" table={{ head: ["Method", "This month", "Last month"], rows: data.map((d) => [d.label, ...d.values.map((v) => `${v}%`)]) }}>
      <GroupedColumns series={[{ name: "This month" }, { name: "Last month", slot: 4 }]} data={data} style={{ style: "unit", unit: "percent", maximumFractionDigits: 1 }} />
    </ChartPanel>
  );
}
