"use client";

import { MultiSelect } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [status, setStatus] = useState(["active", "trial"]);
  return (
    <MultiSelect
      label="Status"
      className="w-44"
      placeholder="Any status"
      value={status}
      onChange={setStatus}
      options={[
        { value: "active", label: "Active", hint: "812" },
        { value: "trial", label: "Trial", hint: "164" },
        { value: "due", label: "Past due", hint: "31" },
        { value: "paused", label: "Paused", hint: "97" },
      ]}
    />
  );
}
