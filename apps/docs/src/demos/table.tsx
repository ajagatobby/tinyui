"use client";

import { Badge, EntityIcon, NameCell, Score, Status, Table, Td, Th, Tr } from "@tinyui/react";
import { ChartNoAxesColumn, CircleDot, CreditCard, Store } from "lucide-react";
import { SHOPS } from "./sample";

export function Basic() {
  return (
    <Table label="Stores">
      <thead>
        <tr>
          <Th icon={Store}>Store</Th>
          <Th icon={ChartNoAxesColumn}>Health</Th>
          <Th icon={CircleDot}>Status</Th>
          <Th icon={CreditCard}>Plan</Th>
          <Th align="right" className="w-full">Sales, 30 days</Th>
        </tr>
      </thead>
      <tbody>
        {SHOPS.slice(0, 5).map((s) => (
          <Tr key={s.name}>
            <Td><NameCell unread={s.unread} icon={<EntityIcon name={s.name} color={s.color} />}>{s.name}</NameCell></Td>
            <Td><Score value={s.score} /></Td>
            <Td><Status tone={s.status === "Active" ? "good" : "fair"}>{s.status}</Status></Td>
            <Td><Badge>{s.plan}</Badge></Td>
            <Td align="right">${s.sales.toLocaleString("en-US")}</Td>
          </Tr>
        ))}
      </tbody>
    </Table>
  );
}
