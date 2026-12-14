"use client";

import { AreaChart, ChartPanel } from "@tinyui/react/charts";

export function Stacked() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const series = [
    { name: "Subscriptions", values: [42, 45, 49, 52, 58, 61, 66, 70, 75, 79, 86, 92].map((v) => v * 1000) },
    { name: "Platform fees", values: [18, 21, 20, 26, 29, 28, 34, 33, 39, 44, 61, 66].map((v) => v * 1000) },
    { name: "Add-ons", values: [6, 7, 9, 8, 11, 13, 12, 16, 17, 19, 27, 31].map((v) => v * 1000) },
  ];
  return (
    <ChartPanel title="Revenue by type" table={{ head: ["Month", ...series.map((s) => s.name)], rows: months.map((m, i) => [m, ...series.map((s) => s.values[i])]) }}>
      <AreaChart labels={months} series={series} style={{ style: "currency", currency: "USD" }} />
    </ChartPanel>
  );
}

export function Single() {
  const days = Array.from({ length: 30 }, (_, i) => `${i + 1} Nov`);
  const visits = days.map((_, i) => Math.round(2400 + i * 46 + Math.sin(i * 0.9) * 420 + (i % 7 > 4 ? -500 : 0)));
  return (
    <ChartPanel title="Checkout visits" table={{ head: ["Day", "Visits"], rows: days.map((d, i) => [d, visits[i]]) }}>
      <AreaChart labels={days} series={[{ name: "Visits", values: visits, slot: 3 }]} />
    </ChartPanel>
  );
}
