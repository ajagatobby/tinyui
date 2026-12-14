"use client";

import { SegmentedTabs } from "@tinyui/react";
import { ChartColumn, LayoutGrid, List } from "lucide-react";
import { useState } from "react";

export function Basic() {
  const [range, setRange] = useState("30");
  return <SegmentedTabs label="Range" value={range} onChange={setRange} options={[{ value: "7", label: "7 days" }, { value: "30", label: "30 days" }, { value: "90", label: "90 days" }]} />;
}

export function Counts() {
  const [view, setView] = useState("all");
  return <SegmentedTabs label="Orders" value={view} onChange={setView} options={[{ value: "all", label: "All", count: 128 }, { value: "open", label: "Open", count: 12 }, { value: "failed", label: "Failed", count: 3 }]} />;
}

export function Icons() {
  const [view, setView] = useState("list");
  return <SegmentedTabs iconOnly label="View" value={view} onChange={setView} options={[{ value: "list", label: "List", icon: List }, { value: "grid", label: "Grid", icon: LayoutGrid }, { value: "chart", label: "Chart", icon: ChartColumn }]} />;
}
