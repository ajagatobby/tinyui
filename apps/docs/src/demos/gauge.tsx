"use client";

import { PanelGrid } from "@tinyui/react";
import { ChartPanel, Gauge } from "@tinyui/react/charts";

export function Basic() {
  return (
    <PanelGrid className="sm:grid-cols-2">
      <ChartPanel title="Sales goal"><Gauge label="this month" value={684000} max={1000000} goal={{ value: 800000, label: "Goal" }} style={{ style: "currency", currency: "USD" }} /></ChartPanel>
      <ChartPanel title="Dispute rate"><Gauge label="of orders" value={0.82} max={1} tone="warn" goal={{ value: 0.75, label: "Limit" }} style={{ style: "unit", unit: "percent", maximumFractionDigits: 2 }} /></ChartPanel>
    </PanelGrid>
  );
}
