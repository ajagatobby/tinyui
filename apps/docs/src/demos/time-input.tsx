"use client";

import { Field, TimeInput } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [opens, setOpens] = useState("09:30");
  const [closes, setCloses] = useState("18:00");
  return (
    <div className="flex gap-5">
      <Field label="Opens">{(f) => <TimeInput {...f} label="Opens" value={opens} onChange={setOpens} />}</Field>
      <Field label="Closes" error={closes <= opens ? "Before it opens" : undefined}>{(f) => <TimeInput {...f} label="Closes" value={closes} onChange={setCloses} step={15} />}</Field>
    </div>
  );
}
