"use client";

import { Reveal, Switch } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [on, setOn] = useState(false);
  return (
    <div className="w-full max-w-sm rounded-panel border border-line-strong px-4 py-3">
      <label className="flex items-center justify-between type-control text-ink">
        Free shipping
        <Switch checked={on} onCheckedChange={setOn} />
      </label>
      <Reveal open={on}>
        <p className="pt-2 type-text text-ink-3">Orders over $50 ship for free. Customers see this at checkout.</p>
      </Reveal>
    </div>
  );
}
