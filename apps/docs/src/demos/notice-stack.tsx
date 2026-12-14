"use client";

import { Button, NoticeStack, type Notice } from "@tinyui/react";
import { CircleCheck, CreditCard, TriangleAlert } from "lucide-react";
import { useState } from "react";

const NOTICES: Notice[] = [
  { id: "1", title: "Import finished", body: "1,204 products are in your catalogue", time: "Now", icon: CircleCheck, tone: "good" },
  { id: "2", title: "Card about to expire", body: "The one ending in 6411, in 9 days", time: "1h", icon: CreditCard },
  { id: "3", title: "Two payouts are late", body: "We are asking the bank about them", time: "3h", icon: TriangleAlert, tone: "warn" },
];

export function Basic() {
  const [items, setItems] = useState(NOTICES);
  return (
    <div className="grid h-64 w-full max-w-80 grid-cols-1 content-start">
      <NoticeStack items={items} onClose={(id) => setItems((all) => all.filter((n) => n.id !== id))} />
      {items.length === 0 && <div className="grid h-40 animate-fade place-items-center"><Button onClick={() => setItems(NOTICES)}>Show them again</Button></div>}
    </div>
  );
}
