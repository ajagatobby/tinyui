"use client";

import { ChartPanel, Donut } from "@tinyui/react/charts";

export function Basic() {
  const parts = [{ name: "Card", value: 827000 }, { name: "Apple Pay", value: 511000 }, { name: "PayPal", value: 428000 }, { name: "Google Pay", value: 357000 }, { name: "Other", value: 203000 }];
  return (
    <ChartPanel title="Revenue by payment method" table={{ head: ["Method", "Revenue"], rows: parts.map((p) => [p.name, p.value]) }}>
      <Donut parts={parts} style={{ style: "currency", currency: "USD" }} caption="Total revenue" />
    </ChartPanel>
  );
}
