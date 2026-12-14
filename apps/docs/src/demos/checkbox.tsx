"use client";

import { Checkbox } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [on, setOn] = useState(true);
  return (
    <label className="flex items-center gap-2.5 type-control text-ink">
      <Checkbox checked={on} onCheckedChange={(v) => setOn(v === true)} />
      Include paused stores
    </label>
  );
}

export function SelectAll() {
  const all = ["Orders", "Customers", "Products"];
  const [picked, setPicked] = useState(["Orders"]);
  return (
    <div className="grid gap-3 type-control text-ink">
      <label className="flex items-center gap-2.5">
        <Checkbox checked={picked.length === all.length ? true : picked.length ? "indeterminate" : false} onCheckedChange={() => setPicked(picked.length === all.length ? [] : all)} />
        Everything
      </label>
      {all.map((name) => (
        <label key={name} className="ml-6 flex items-center gap-2.5">
          <Checkbox checked={picked.includes(name)} onCheckedChange={() => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]))} />
          {name}
        </label>
      ))}
    </div>
  );
}
