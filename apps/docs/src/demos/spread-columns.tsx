"use client";

import { ChartPanel, SpreadColumns } from "@tinyui/react/charts";

export function Basic() {
  // How many orders fall in each $25 band.
  const data = [
    { label: "Jan", bands: [0, 1, 3, 8, 15, 24, 31, 26, 17, 9, 4, 1] },
    { label: "Feb", bands: [0, 0, 2, 6, 14, 27, 30, 18, 8, 2, 0, 0] },
    { label: "Mar", bands: [1, 2, 4, 9, 16, 22, 34, 30, 19, 11, 5, 2] },
    { label: "Apr", bands: [0, 1, 4, 10, 19, 29, 38, 33, 21, 12, 6, 2] },
    { label: "May", bands: [0, 1, 5, 12, 22, 30, 28, 16, 9, 4, 1, 0] },
    { label: "Jun", bands: [1, 3, 6, 11, 18, 26, 36, 34, 24, 13, 7, 3] },
  ];
  return (
    <ChartPanel title="Order size by month" table={{ head: ["Month", ...data[0].bands.map((_, i) => `$${i * 25}+`)], rows: data.map((d) => [d.label, ...d.bands]) }}>
      <SpreadColumns data={data} bandSize={25} unit="orders" style={{ style: "currency", currency: "USD" }} height={260} />
    </ChartPanel>
  );
}
