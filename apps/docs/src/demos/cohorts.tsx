"use client";

import { ChartPanel, Cohorts } from "@tinyui/react/charts";

export function Basic() {
  const curve = [1, 0.71, 0.58, 0.52, 0.48, 0.46];
  const rows = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((name, i) => ({ name, size: [412, 388, 455, 521, 604, 573][i], values: curve.slice(0, 6 - i).map((v, p) => (p ? Math.min(1, v + i * 0.025) : 1)) }));
  return (
    <ChartPanel title="Customers who buy again">
      <Cohorts rows={rows} periods={["Start", "+1 mo", "+2 mo", "+3 mo", "+4 mo", "+5 mo"]} />
    </ChartPanel>
  );
}
