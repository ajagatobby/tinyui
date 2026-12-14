"use client";

import { Field, NumberInput } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [fee, setFee] = useState(2.5);
  const [days, setDays] = useState(14);
  return (
    <div className="grid w-full max-w-md gap-4 sm:grid-cols-2">
      <Field label="Platform fee" hint="From 0 to 10 percent.">{(p) => <NumberInput {...p} value={fee} onChange={setFee} min={0} max={10} step={0.1} after="%" />}</Field>
      <Field label="Free trial">{(p) => <NumberInput {...p} value={days} onChange={setDays} min={0} max={90} after="days" />}</Field>
    </div>
  );
}
