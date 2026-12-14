"use client";

import { ChartPanel, StatusStrip } from "@tinyui/react/charts";

export function Basic() {
  const days = (bad: number[], slow: number[]) => Array.from({ length: 60 }, (_, i) => ({ label: `${60 - i} days ago`, tone: bad.includes(i) ? ("bad" as const) : slow.includes(i) ? ("warn" as const) : ("good" as const), note: bad.includes(i) ? "Down for 42 min" : slow.includes(i) ? "Slow for 18 min" : "No problems" }));
  return (
    <ChartPanel title="Last 60 days">
      <div className="grid gap-6">
        <StatusStrip name="Checkout" summary="99.98% up" days={days([], [38])} />
        <StatusStrip name="Storefront sync" summary="99.4% up" days={days([17, 18], [19, 44])} />
      </div>
    </ChartPanel>
  );
}
