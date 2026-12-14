"use client";

import { ChartPanel, ScrubChart } from "@tinyui/react/charts";

const WEEKS = Array.from({ length: 16 }, (_, i) => `Week ${i + 1}`);
const SERIES = [
  { name: "Online", values: [42, 46, 44, 53, 61, 58, 66, 79, 74, 82, 97, 93, 104, 121, 117, 138].map((n) => n * 1000) },
  { name: "In store", values: [61, 58, 63, 60, 55, 57, 64, 62, 58, 66, 63, 69, 72, 68, 75, 79].map((n) => n * 1000) },
  { name: "Wholesale", values: [18, 22, 21, 19, 26, 31, 29, 27, 34, 39, 36, 33, 41, 47, 44, 51].map((n) => n * 1000) },
];

export function Basic() {
  return (
    <ChartPanel title="Sales by channel" table={{ head: ["Week", ...SERIES.map((s) => s.name)], rows: WEEKS.map((w, i) => [w, ...SERIES.map((s) => `$${s.values[i].toLocaleString("en-US")}`)]) }}>
      <ScrubChart play label="Sales by channel, week by week" series={SERIES} labels={WEEKS} style={{ style: "currency", currency: "USD" }} height={240} />
    </ChartPanel>
  );
}
