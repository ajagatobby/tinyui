"use client";

import { CheckCards } from "@tinyui/react";
import { ChartColumn, CreditCard, Repeat, TrendingUp } from "lucide-react";
import { useState } from "react";

export function Basic() {
  const [tools, setTools] = useState(["checkout"]);
  return <CheckCards label="Tools" value={tools} onChange={setTools} className="w-full max-w-md sm:grid-cols-2" options={[{ value: "checkout", label: "Checkout", body: "Your own pay page", icon: CreditCard }, { value: "add-ons", label: "Add-ons", body: "Offers after paying", icon: TrendingUp }, { value: "subscriptions", label: "Subscriptions", body: "Repeat orders", icon: Repeat }, { value: "analytics", label: "Analytics", body: "Sales and margins", icon: ChartColumn }]} />;
}
