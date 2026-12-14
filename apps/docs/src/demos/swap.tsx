"use client";

import { Button, Swap } from "@tinyui/react";
import { Bell, BellOff } from "lucide-react";
import { useState } from "react";

export function Basic() {
  const [on, setOn] = useState(true);
  return (
    <Button onClick={() => setOn(!on)} aria-pressed={on}>
      <Swap id={on ? "on" : "off"}>{on ? <Bell className="size-3.5" strokeWidth={1.75} /> : <BellOff className="size-3.5" strokeWidth={1.75} />}</Swap>
      Alerts
    </Button>
  );
}
