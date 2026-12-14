"use client";

import { Accordion, Badge, Button, Checkbox } from "@tinyui/react";
import { CreditCard, Store, Truck } from "lucide-react";

export function Basic() {
  return (
    <Accordion
      className="w-full max-w-lg"
      defaultOpen={["when"]}
      items={[
        { value: "when", title: "When do payouts arrive?", content: "They leave every Monday and take two to three working days." },
        { value: "fee", title: "What does each payment cost?", content: "The payment provider's fee plus your platform fee. Both are shown on every order." },
        { value: "refund", title: "Who pays for a refund?", content: "The store. It comes out of the next payout." },
      ]}
    />
  );
}

export function Boxed() {
  return (
    <Accordion
      boxed
      multiple
      className="w-full max-w-lg"
      defaultOpen={["store"]}
      items={[
        { value: "store", icon: <Store aria-hidden className="size-4 text-ink-3" strokeWidth={1.75} />, title: "Connect a store", meta: <Badge tone="good">Done</Badge>, content: "northlane.example is connected." },
        { value: "pay", icon: <CreditCard aria-hidden className="size-4 text-ink-3" strokeWidth={1.75} />, title: "Set up payments", meta: <Badge>2 left</Badge>, content: <div className="grid gap-3"><label className="flex items-center gap-2.5"><Checkbox />Confirm the business address</label><label className="flex items-center gap-2.5"><Checkbox />Add a bank account</label><Button className="w-fit">Continue</Button></div> },
        { value: "ship", icon: <Truck aria-hidden className="size-4 text-ink-3" strokeWidth={1.75} />, title: "Shipping", meta: "Not started", content: "Add at least one shipping rate." },
      ]}
    />
  );
}
