"use client";

import { Details, Tabs } from "@tinyui/react";
import { ChartPie, Package, Users } from "lucide-react";

export function Basic() {
  return (
    <Tabs
      className="w-full max-w-lg"
      label="Northlane"
      items={[
        { value: "overview", label: "Overview", content: <Details items={[{ label: "Plan", value: "Scale" }, { label: "Joined", value: "12 Dec 2026" }]} /> },
        { value: "orders", label: "Orders", count: 128, content: <p className="type-text text-ink-2">Orders go here.</p> },
        { value: "team", label: "Team", count: 4, content: <p className="type-text text-ink-2">People go here.</p> },
      ]}
    />
  );
}

export function Icons() {
  return (
    <Tabs
      className="w-full max-w-lg"
      label="Your work"
      items={[
        { value: "summary", label: "Summary", icon: ChartPie, content: <p className="type-text text-ink-2">What needs you today.</p> },
        { value: "orders", label: "Orders", icon: Package, count: 12, content: <p className="type-text text-ink-2">Orders assigned to you.</p> },
        { value: "team", label: "Team", icon: Users, content: <p className="type-text text-ink-2">What everyone else is on.</p> },
      ]}
    />
  );
}
