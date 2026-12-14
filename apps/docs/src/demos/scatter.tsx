"use client";

import { ChartPanel, Scatter } from "@tinyui/react/charts";

export function Basic() {
  const points = Array.from({ length: 26 }, (_, i) => {
    const spend = 4 + ((i * 37) % 60);
    return { name: `Campaign ${i + 1}`, x: spend * 1000, y: Math.round((spend * (2.1 + ((i * 13) % 10) / 9) + 8) * 1000), size: 40 + ((i * 53) % 260), group: ["Meta", "TikTok", "Google"][i % 3] };
  });
  return (
    <ChartPanel title="Ad spend and sales" table={{ head: ["Campaign", "Source", "Spend", "Sales", "Orders"], rows: points.map((p) => [p.name, p.group, p.x, p.y, p.size]) }}>
      <Scatter points={points} groups={[{ name: "Meta" }, { name: "TikTok", slot: 6 }, { name: "Google", slot: 3 }]} xName="Spend" yName="Sales" xStyle={{ style: "currency", currency: "USD" }} yStyle={{ style: "currency", currency: "USD" }} />
    </ChartPanel>
  );
}
