"use client";

import { ChartPanel, RangeBars } from "@tinyui/react/charts";

export function Basic() {
  const data = [[11, 16], [10, 16], [12, 17], [9, 12], [12, 17], [8, 15], [12, 17], [9, 13], [11, 17], [10, 14], [12, 15], [9, 13], [10, 16], [11, 17]].map(([low, high], i) => ({ label: `${i + 1} Dec`, low: low * 1000, high: high * 1000 }));
  return (
    <ChartPanel title="Sales by day" figure="$2.04M" change={{ value: 12, note: "from last week" }} table={{ head: ["Day", "Low", "High"], rows: data.map((d) => [d.label, d.low, d.high]) }}>
      <div className="max-w-sm"><RangeBars data={data} style={{ style: "currency", currency: "USD" }} /></div>
    </ChartPanel>
  );
}
