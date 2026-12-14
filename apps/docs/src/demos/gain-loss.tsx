"use client";

import { ChartPanel, GainLoss } from "@tinyui/react/charts";

export function Basic() {
  const data = [["Jan", 62, 18], ["Feb", 71, 24], ["Mar", 58, 31], ["Apr", 84, 22], ["May", 90, 27], ["Jun", 44, 52], ["Jul", 79, 30], ["Aug", 96, 26]].map(([label, gain, loss]) => ({ label: String(label), gain: Number(gain), loss: Number(loss) }));
  return (
    <ChartPanel title="Stores joining and leaving" table={{ head: ["Month", "Joined", "Left", "Net"], rows: data.map((d) => [d.label, d.gain, d.loss, d.gain - d.loss]) }}>
      <GainLoss data={data} names={["joined", "left"]} />
    </ChartPanel>
  );
}
