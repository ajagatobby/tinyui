"use client";

import { EntityIcon } from "@tinyui/react";
import { ChartPanel, RankedBars } from "@tinyui/react/charts";
import { SHOPS } from "./sample";

export function Basic() {
  const top = [...SHOPS].sort((a, b) => b.sales - a.sales).slice(0, 7);
  return (
    <ChartPanel title="Top stores by sales">
      <RankedBars style={{ style: "currency", currency: "USD" }} data={top.map((s) => ({ name: s.name, value: s.sales, icon: <EntityIcon name={s.name} color={s.color} /> }))} />
    </ChartPanel>
  );
}
