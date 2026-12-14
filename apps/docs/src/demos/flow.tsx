"use client";

import { Switch } from "@tinyui/react";
import { ChartPanel, Flow } from "@tinyui/react/charts";
import { useState } from "react";

export function Basic() {
  const nodes = [
    { id: "meta", name: "Meta", column: 0 },
    { id: "google", name: "Google", column: 0 },
    { id: "email", name: "Email", column: 0 },
    { id: "card", name: "Card", column: 1, slot: 4 as const },
    { id: "wallet", name: "Wallet", column: 1, slot: 5 as const },
    { id: "paid", name: "Paid", column: 2, slot: 1 as const },
    { id: "failed", name: "Failed", column: 2, slot: 6 as const },
  ];
  const links = [
    { from: "meta", to: "card", value: 8200 }, { from: "meta", to: "wallet", value: 5100 },
    { from: "google", to: "card", value: 6400 }, { from: "google", to: "wallet", value: 2900 },
    { from: "email", to: "card", value: 1900 }, { from: "email", to: "wallet", value: 2400 },
    { from: "card", to: "paid", value: 14100 }, { from: "card", to: "failed", value: 2400 },
    { from: "wallet", to: "paid", value: 9900 }, { from: "wallet", to: "failed", value: 500 },
  ];
  const name = (id: string) => nodes.find((n) => n.id === id)?.name ?? id;
  return (
    <ChartPanel title="From click to payment" table={{ head: ["From", "To", "Orders"], rows: links.map((l) => [name(l.from), name(l.to), l.value]) }}>
      <Flow nodes={nodes} links={links} />
    </ChartPanel>
  );
}

export function Live() {
  const nodes = [
    { id: "web", name: "Web", column: 0 },
    { id: "app", name: "App", column: 0 },
    { id: "till", name: "Till", column: 0 },
    { id: "check", name: "Fraud check", column: 1, slot: 5 as const },
    { id: "bank", name: "Bank", column: 2, slot: 4 as const },
    { id: "paid", name: "Paid", column: 3, slot: 1 as const },
    { id: "review", name: "Review", column: 3, slot: 6 as const },
  ];
  const links = [
    { from: "web", to: "check", value: 5200 }, { from: "app", to: "check", value: 3900 }, { from: "till", to: "check", value: 2100 },
    { from: "check", to: "bank", value: 10100 }, { from: "check", to: "review", value: 1100 },
    { from: "bank", to: "paid", value: 9400 }, { from: "bank", to: "review", value: 700 },
  ];
  const [live, setLive] = useState(true);
  return (
    <ChartPanel title="Payments on their way" actions={<label className="flex items-center gap-2 type-small text-ink-2">Live<Switch checked={live} onCheckedChange={setLive} /></label>}>
      <Flow live={live} nodes={nodes} links={links} height={260} />
    </ChartPanel>
  );
}
