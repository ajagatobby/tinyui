"use client";

import { RadioGroup } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [when, setWhen] = useState("weekly");
  return <RadioGroup label="Payouts" value={when} onChange={setWhen} options={[{ value: "daily", label: "Every day" }, { value: "weekly", label: "Every week" }, { value: "monthly", label: "Every month", disabled: true }]} />;
}

export function Cards() {
  const [mode, setMode] = useState("soft");
  return (
    <RadioGroup
      cards
      label="Access before a subscription"
      className="w-full max-w-sm"
      value={mode}
      onChange={setMode}
      options={[
        { value: "open", label: "Open", body: "Stores can use everything." },
        { value: "soft", label: "Limited", body: "Stores can look around, up to a limit you set." },
        { value: "hard", label: "Closed", body: "Stores subscribe first." },
      ]}
    />
  );
}
