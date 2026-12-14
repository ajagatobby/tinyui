"use client";

import { ChartPanel, Waterfall } from "@tinyui/react/charts";

export function Basic() {
  const steps = [
    { name: "Sales", value: 184200, total: true },
    { name: "Add-ons", value: 31400 },
    { name: "Refunds", value: -12800 },
    { name: "Ads", value: -58600 },
    { name: "Products", value: -49300 },
    { name: "Fees", value: -9700 },
    { name: "Profit", value: 85200, total: true },
  ];
  return (
    <ChartPanel title="From sales to profit" table={{ head: ["Step", "Amount"], rows: steps.map((s) => [s.name, s.value]) }}>
      <Waterfall steps={steps} style={{ style: "currency", currency: "USD" }} height={250} />
    </ChartPanel>
  );
}
