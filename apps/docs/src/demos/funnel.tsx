"use client";

import { ChartPanel, Funnel } from "@tinyui/react/charts";

export function Basic() {
  const stages = [{ name: "Checkout opened", value: 67500 }, { name: "Address added", value: 45200 }, { name: "Payment started", value: 34100 }, { name: "Paid", value: 24600 }, { name: "Add-on taken", value: 9400 }];
  return (
    <ChartPanel title="Checkout funnel" table={{ head: ["Stage", "Shoppers"], rows: stages.map((s) => [s.name, s.value]) }}>
      <Funnel stages={stages} />
    </ChartPanel>
  );
}
