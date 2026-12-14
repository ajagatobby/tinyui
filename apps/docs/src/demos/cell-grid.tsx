"use client";

import { CellGrid, type CellColumn, type CellRow } from "@tinyui/react";
import { useState } from "react";

const USD = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const;
const COLUMNS: CellColumn[] = [
  { key: "store", title: "Store", width: 150, readOnly: true },
  { key: "jan", title: "January", number: true, format: USD },
  { key: "feb", title: "February", number: true, format: USD },
  { key: "mar", title: "March", number: true, format: USD },
  { key: "note", title: "Note", width: 180 },
];
const ROWS: CellRow[] = [
  { store: "Petrichor", jan: 18000, feb: 19500, mar: 21000, note: "Second store in March" },
  { store: "Northlane", jan: 16400, feb: 16400, mar: 17800, note: "" },
  { store: "Studio Orrin", jan: 9200, feb: 8700, mar: 9900, note: "" },
  { store: "Halden", jan: 7600, feb: 8100, mar: 8800, note: "Closed for a week in January" },
  { store: "Loomwell", jan: 6100, feb: 6900, mar: 7300, note: "" },
  { store: "Solvei", jan: 5200, feb: 5600, mar: 6400, note: "" },
];

export function Basic() {
  const [rows, setRows] = useState(ROWS);
  return <CellGrid className="w-full" label="Sales plan" columns={COLUMNS} rows={rows} onChange={setRows} />;
}
