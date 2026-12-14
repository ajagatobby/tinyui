"use client";

import { ChartPanel, ShareBar } from "@tinyui/react/charts";

export function Basic() {
  return (
    <ChartPanel title="Stores by plan">
      <ShareBar parts={[{ name: "Scale", value: 214 }, { name: "Growth", value: 486 }, { name: "Starter", value: 391 }, { name: "Free trial", value: 113 }]} />
    </ChartPanel>
  );
}
