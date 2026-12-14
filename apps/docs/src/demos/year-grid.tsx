"use client";

import { ChartPanel, YearGrid } from "@tinyui/react/charts";

// Busier towards the end of the year and at the weekend, with two weeks closed in summer.
const ORDERS = Array.from({ length: 365 }, (_, i) => (i > 225 && i < 240 ? 0 : Math.max(0, Math.round(6 + i / 14 + (i % 7 > 4 ? 12 : 0) + ((i * 37) % 23) - 11))));

export function Basic() {
  return (
    <ChartPanel title="Orders this year" figure={ORDERS.reduce((a, b) => a + b, 0).toLocaleString("en-US")} figureNote="in 365 days">
      <YearGrid values={ORDERS} end="2026-12-14" unit="orders" />
    </ChartPanel>
  );
}
