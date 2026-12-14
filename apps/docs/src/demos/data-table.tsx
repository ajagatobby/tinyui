"use client";

import { Badge, DataTable, EntityIcon, NameCell, Score, Status, type DataColumn, type DataRow } from "@tinyui/react";
import { SHOPS } from "./sample";

const USD = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;
const dollars = (n: number) => n.toLocaleString("en-US", USD);

const columns: DataColumn[] = [
  { key: "name", label: "Store", sort: true },
  { key: "health", label: "Health", sort: true, help: "How well the store is doing, out of 100." },
  { key: "status", label: "Status", sort: true, group: true },
  { key: "plan", label: "Plan", sort: true, group: true },
  { key: "country", label: "Country", sort: true, group: true },
  { key: "staff", label: "Team", align: "right" },
  { key: "domain", label: "Domain", hidden: true },
  { key: "sales", label: "Sales, 30 days", align: "right", sort: true, sum: USD },
];
const rows: DataRow[] = SHOPS.map((s) => ({
  id: s.domain,
  name: s.name,
  cells: {
    name: <NameCell icon={<EntityIcon name={s.name} color={s.color} />}>{s.name}</NameCell>,
    health: <Score value={s.score} />,
    status: <Status tone={s.status === "Active" ? "good" : s.status === "Past due" ? "bad" : "neutral"}>{s.status}</Status>,
    plan: <Badge>{s.plan}</Badge>,
    country: s.country,
    staff: s.staff,
    domain: s.domain,
    sales: dollars(s.sales),
  },
  values: { name: s.name, health: s.score, status: s.status, plan: s.plan, country: s.country, sales: s.sales },
}));

export function Everything() {
  return (
    <div className="flex h-96 flex-col">
      <DataTable id="demo-stores" label="Stores" columns={columns} rows={rows} sort={{ key: "sales", desc: true }} fill />
    </div>
  );
}

export function Plain() {
  return <DataTable id="demo-plain" label="Newest stores" columns={columns.filter((c) => ["name", "plan", "sales"].includes(c.key))} rows={rows.slice(0, 4)} pick={false} />;
}
