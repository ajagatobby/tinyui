"use client";

import { ChartPanel, DayDial } from "@tinyui/react/charts";

// Orders per quarter of an hour: a small lunch, a big evening.
const ORDERS = Array.from({ length: 96 }, (_, i) => Math.max(1, Math.round(Math.exp(-((i / 4 - 12.5) ** 2) / 5) * 9 + Math.exp(-((i / 4 - 20) ** 2) / 7) * 19 + ((i * 7) % 5))));
const perHour = Array.from({ length: 24 }, (_, h) => [`${String(h).padStart(2, "0")}:00`, ORDERS.slice(h * 4, h * 4 + 4).reduce((a, b) => a + b, 0)]);

export function Basic() {
  return (
    <ChartPanel title="Orders today" table={{ head: ["Hour", "Orders"], rows: perHour }}>
      <DayDial play label="Orders up to this time" values={ORDERS} />
    </ChartPanel>
  );
}
