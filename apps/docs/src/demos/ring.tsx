"use client";

import { Button, Ring } from "@tinyui/react";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

export function Basic() {
  const [done, setDone] = useState(3);
  return (
    <div className="grid justify-items-center gap-6">
      <Ring size="lg" value={done} max={6} label="Setup steps done" />
      <span className="flex gap-2">
        <Button icon={Minus} disabled={done === 0} onClick={() => setDone(done - 1)}>Undo a step</Button>
        <Button icon={Plus} disabled={done === 6} onClick={() => setDone(done + 1)}>Finish a step</Button>
      </span>
    </div>
  );
}

export function Sizes() {
  return (
    <div className="flex items-center gap-6 type-control text-ink">
      <Ring size="lg" value={5} max={5} label="Payouts sent" tone="good" />
      <Ring value={4} max={7} label="Returns checked" tone="fair" />
      <Ring value={2} max={5} label="Disputes answered" tone="bad" />
      <span className="flex items-center gap-2"><Ring size="sm" value={2} max={4} label="Setup" tone="warn" />2 of 4 steps</span>
    </div>
  );
}
