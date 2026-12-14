"use client";

import { RollingNumber, SegmentedTabs } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [period, setPeriod] = useState("week");
  const sales = { day: 6240, week: 41870, month: 184200 }[period] ?? 0;
  return (
    <div className="grid justify-items-center gap-4">
      <RollingNumber value={`$${sales.toLocaleString("en-US")}`} className="type-figure text-ink-strong" />
      <SegmentedTabs label="Period" value={period} onChange={setPeriod} options={[{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month" }]} />
    </div>
  );
}
