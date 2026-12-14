"use client";

import { Button, Scene, SceneCard, SceneSteps } from "@tinyui/react";
import { useState } from "react";

const ORDER = [{ label: "Paid with Apple Pay", note: "$69.00" }, { label: "Order #2048 created", note: "Paid" }, { label: "Customer and address added" }];

/** Plays once. `note` says that the numbers are made up. */
export function Plays() {
  const [round, setRound] = useState(0);
  return (
    <div className="grid w-full justify-items-center gap-4">
      <div className="h-100 w-full max-w-120">
        <Scene id={String(round)} art="/art.svg"><SceneCard title="New orders" note="Sample"><SceneSteps steps={ORDER} /></SceneCard></Scene>
      </div>
      <Button onClick={() => setRound((n) => n + 1)}>Play again</Button>
    </div>
  );
}

/** With `done` it shows how far something real is. */
export function Follows() {
  const [done, setDone] = useState(1);
  return (
    <div className="grid w-full justify-items-center gap-4">
      <div className="h-100 w-full max-w-120">
        <Scene id="setup" art="/art.svg"><SceneCard title="Setting up your account"><SceneSteps done={done} steps={[{ label: "Payment received" }, { label: "Plan switched on" }, { label: "Dashboard ready" }]} /></SceneCard></Scene>
      </div>
      <Button onClick={() => setDone((n) => (n % 3) + 1)}>Next</Button>
    </div>
  );
}
