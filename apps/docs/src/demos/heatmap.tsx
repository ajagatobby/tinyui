"use client";

import { ChartPanel, Heatmap } from "@tinyui/react/charts";

export function Basic() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const hours = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, "0")}:00`);
  // Busy evenings, quiet nights, a lift at the weekend.
  const values = days.map((_, d) => hours.map((_, h) => Math.max(0, Math.round((Math.exp(-((h - 20) ** 2) / 14) * 90 + Math.exp(-((h - 12) ** 2) / 10) * 48) * (d > 4 ? 1.3 : 1) + ((d * 7 + h * 5) % 11) - 4))));
  return (
    <ChartPanel title="When orders come in" table={{ head: ["Day", ...hours], rows: days.map((d, i) => [d, ...values[i]]) }}>
      <Heatmap rows={days} columns={hours} values={values} unit="orders" every={6} />
    </ChartPanel>
  );
}
