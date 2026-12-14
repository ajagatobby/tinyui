"use client";

import { SegmentedTabs } from "@tinyui/react";
import { ChartPanel, GoalRings } from "@tinyui/react/charts";
import { useState } from "react";

const DAYS = {
  yesterday: { sales: 9800, orders: 74, replies: 31 },
  today: { sales: 12480, orders: 61, replies: 42 },
};

export function Basic() {
  const [day, setDay] = useState<keyof typeof DAYS>("today");
  const d = DAYS[day];
  return (
    <ChartPanel title="Goals for the day" actions={<SegmentedTabs label="Day" value={day} onChange={setDay} options={[{ value: "yesterday", label: "Yesterday" }, { value: "today", label: "Today" }]} />}>
      <GoalRings
        label="Goals for the day"
        goals={[
          { name: "Sales", value: d.sales, goal: 15000, style: { style: "currency", currency: "USD" } },
          { name: "Orders", value: d.orders, goal: 80, slot: 5 },
          { name: "Replies", value: d.replies, goal: 40, slot: 3 },
        ]}
      />
    </ChartPanel>
  );
}
