"use client";

import { ChartPanel, PinBars } from "@tinyui/react/charts";

export function Basic() {
  return (
    <ChartPanel title="Sales by region">
      <PinBars style={{ style: "currency", currency: "USD" }} data={[{ name: "Europe", value: 478000 }, { name: "North America", value: 596000 }, { name: "Asia Pacific", value: 386000 }, { name: "Rest of world", value: 74000 }]} />
    </ChartPanel>
  );
}
