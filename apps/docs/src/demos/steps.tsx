"use client";

import { Button, Steps } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [at, setAt] = useState(1);
  return (
    <div className="grid w-full max-w-xl gap-6">
      <Steps label="Set up a store" current={at} items={[{ title: "Connect", body: "Link your storefront" }, { title: "Payments", body: "Choose a provider" }, { title: "Go live", body: "Switch the checkout on" }]} />
      <div className="flex justify-end gap-2">
        <Button variant="ghost" disabled={at === 0} onClick={() => setAt(at - 1)}>Back</Button>
        <Button variant="primary" onClick={() => setAt(at === 3 ? 0 : at + 1)}>{at === 3 ? "Start again" : at === 2 ? "Finish" : "Continue"}</Button>
      </div>
    </div>
  );
}
