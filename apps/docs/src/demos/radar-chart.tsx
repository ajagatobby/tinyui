"use client";

import { SegmentedTabs } from "@tinyui/react";
import { ChartPanel, RadarChart } from "@tinyui/react/charts";
import { useState } from "react";

const AXES = ["Delivery", "Price", "Quality", "Returns", "Help", "Website"];
const STORES = { northlane: [92, 61, 88, 74, 96, 83], halden: [58, 84, 79, 46, 63, 71] };
const AVERAGE = [72, 70, 74, 66, 70, 68];

export function Basic() {
  const [store, setStore] = useState<keyof typeof STORES>("northlane");
  const name = store === "northlane" ? "Northlane" : "Halden";
  return (
    <ChartPanel title="What customers say" actions={<SegmentedTabs label="Store" value={store} onChange={setStore} options={[{ value: "northlane", label: "Northlane" }, { value: "halden", label: "Halden" }]} />} table={{ head: ["", name, "All stores"], rows: AXES.map((a, i) => [a, STORES[store][i], AVERAGE[i]]) }}>
      <RadarChart label="Scores out of 100" axes={AXES} series={[{ name, values: STORES[store] }, { name: "All stores", values: AVERAGE, slot: 6 }]} />
    </ChartPanel>
  );
}
