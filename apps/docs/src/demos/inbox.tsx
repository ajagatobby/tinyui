"use client";

import { Avatar, Button, Inbox, type InboxItem } from "@tinyui/react";
import { Banknote, TriangleAlert } from "lucide-react";
import { useState } from "react";

const ITEMS: InboxItem[] = [
  { id: "1", unread: true, time: "2m", icon: <Avatar name="Ines Moreau" />, title: "Ines asked you to check a refund", body: "Order 4182, $86. The customer says it arrived broken.", action: <><Button size="sm">Approve</Button><Button size="sm" variant="ghost">Open order</Button></> },
  { id: "2", unread: true, time: "1h", icon: <TriangleAlert strokeWidth={1.75} className="text-warn-ink" />, title: "Halden is low on stock", body: "Four products have fewer than ten left." },
  { id: "3", unread: true, time: "3h", icon: <Banknote strokeWidth={1.75} />, title: "Payout sent", body: "$12,480 is on its way to your bank." },
  { id: "4", time: "Mon", icon: <Avatar name="Tom Okafor" />, title: "Tom joined the team" },
];

export function Basic() {
  const [items, setItems] = useState(ITEMS);
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-panel border border-line bg-raised">
      <Inbox className="h-100" items={items} onRead={(ids) => setItems((all) => all.map((i) => (ids.includes(i.id) ? { ...i, unread: false } : i)))} />
    </div>
  );
}
