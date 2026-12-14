"use client";

import { ChartPanel, LineChart } from "@tinyui/react/charts";

export function Compare() {
  const weeks = Array.from({ length: 12 }, (_, i) => `W${i + 37}`);
  const now = [41, 44, 43, 49, 52, 50, 57, 61, 60, 68, 72, 79].map((v) => v * 1000);
  const before = [38, 37, 40, 41, 44, 43, 45, 49, 48, 50, 53, 55].map((v) => v * 1000);
  return (
    <ChartPanel title="Weekly sales" figure="$79,000" change={{ value: 43.6, note: "from last year" }} table={{ head: ["Week", "This year", "Last year"], rows: weeks.map((w, i) => [w, now[i], before[i]]) }}>
      <LineChart labels={weeks} series={[{ name: "This year", values: now }, { name: "Last year", values: before, slot: 4, dashed: true }]} style={{ style: "currency", currency: "USD" }} />
    </ChartPanel>
  );
}

export function Goal() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
  const stores = [320, 356, 401, 452, 498, 570, 634, 702];
  return (
    <ChartPanel title="Active stores" table={{ head: ["Month", "Stores"], rows: months.map((m, i) => [m, stores[i]]) }}>
      <LineChart labels={months} series={[{ name: "Stores", values: stores }]} goal={{ value: 800, label: "Goal" }} />
    </ChartPanel>
  );
}

export function Running() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"];
  const rate = [0.24, 0.26, null, 0.31, 0.29, 0.33, 0.12]; // nobody came on Wednesday
  return (
    <ChartPanel title="Conversion" table={{ head: ["Day", "Conversion"], rows: days.map((d, i) => [d, rate[i] === null ? "–" : `${Math.round(rate[i] * 100)}%`]) }}>
      <LineChart labels={days} series={[{ name: "Conversion", values: rate }]} style={{ style: "percent" }} running />
    </ChartPanel>
  );
}
