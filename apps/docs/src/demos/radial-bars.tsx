"use client";

import { ChartPanel, RadialBars } from "@tinyui/react/charts";

export function Basic() {
  return (
    <ChartPanel title="Visits by channel">
      <RadialBars label="Visits by channel" data={[{ name: "Search", value: 48200 }, { name: "Social", value: 36900 }, { name: "Email", value: 27400 }, { name: "Direct", value: 18100 }, { name: "Ads", value: 9600 }]} />
    </ChartPanel>
  );
}
