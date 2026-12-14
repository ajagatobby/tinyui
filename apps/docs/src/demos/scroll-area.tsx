"use client";

import { Button, Menu, ScrollArea, Table, Td, Th, Tr } from "@tinyui/react";
import { Columns3 } from "lucide-react";

const EVENTS = ["Order paid", "Refund sent", "Checkout opened", "Coupon used", "Card declined", "Order shipped", "Review left", "Plan changed", "Payout sent", "Address fixed", "Order paid", "Dispute won", "Stock added", "Order paid"];

/** `className` is its size on the page, `view` is the padding inside. */
export function List() {
  return (
    <ScrollArea tabIndex={0} role="region" aria-label="Events" className="h-56 w-full max-w-72 rounded-panel border border-line" view="focus-ring p-1 -outline-offset-2!">
      {EVENTS.map((e, i) => (
        <p key={i} className="flex h-7 items-center justify-between rounded-control px-2 type-control text-ink hover:bg-hover">
          {e} <span className="text-ink-3 tabular-nums">{i + 1} min</span>
        </p>
      ))}
    </ScrollArea>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const STORES = ["Northlane", "Petrichor", "Olive and Oak", "Fernhill", "Saltwater", "Juniper", "Halden", "Marlowe", "Wren", "Tidewell"];

/** A `Table` scrolls by itself. The bar starts under the header, because the header stays. */
export function BothWays() {
  return (
    <Table label="Orders per month" className="h-64 w-full max-w-xl rounded-panel border border-line">
      <thead>
        <tr><Th>Store</Th>{MONTHS.map((m) => <Th key={m} align="right">{m}</Th>)}</tr>
      </thead>
      <tbody>
        {STORES.map((s, i) => (
          <Tr key={s}><Td className="whitespace-nowrap">{s}</Td>{MONTHS.map((m, j) => <Td key={m} className="text-right tabular-nums">{120 + ((i * 37 + j * 53) % 190)}</Td>)}</Tr>
        ))}
      </tbody>
    </Table>
  );
}

/** Menus, selects, searches, modals and sheets have it built in. */
export function LongMenu() {
  return <Menu align="start" trigger={<Button icon={Columns3}>Columns</Button>} items={[...MONTHS, ...STORES, ...EVENTS.slice(0, 9)].map((label, i) => ({ label: `${label} ${i + 1}`, checked: i % 3 === 0 }))} />;
}
