"use client";

import { Badge, Button, Details, Score, Sheet, ModalClose, Timeline } from "@tinyui/react";
import { CreditCard, Store, TriangleAlert } from "lucide-react";

export function Basic() {
  return (
    <Sheet
      trigger={<Button>Open store</Button>}
      title="Northlane"
      body="northlane.example"
      footer={
        <>
          <ModalClose asChild><Button size="lg" variant="ghost">Close</Button></ModalClose>
          <Button size="lg" variant="primary">Open full page</Button>
        </>
      }
    >
      <Details
        items={[
          { label: "Health", value: <Score value={99} /> },
          { label: "Plan", value: <Badge>Scale</Badge> },
          { label: "Owner", value: "Ines Moreau" },
          { label: "Domain", value: "northlane.example" },
          { label: "Sales, 30 days", value: "$184,200" },
        ]}
      />
      <h3 className="mt-8 mb-4 type-control text-ink-strong">Activity</h3>
      <Timeline
        items={[
          { id: "1", icon: CreditCard, tone: "good", title: "Payment received", time: "2h ago" },
          { id: "2", icon: TriangleAlert, tone: "warn", title: "Card about to expire", time: "Yesterday", body: "We emailed the owner." },
          { id: "3", icon: Store, title: "Store connected", time: "12 Nov" },
        ]}
      />
    </Sheet>
  );
}
