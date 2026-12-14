"use client";

import { Announcement, Badge, Button } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full">
      <Announcement open={open} onClose={() => setOpen(false)} badge={<Badge tone="fair">New</Badge>} action="See how" onAction={() => {}}>Payouts now arrive the same day</Announcement>
      <div className="grid h-32 place-items-center">{open ? <span className="type-text text-ink-3">Your page</span> : <Button onClick={() => setOpen(true)}>Bring it back</Button>}</div>
    </div>
  );
}
