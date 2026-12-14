"use client";

import { ActionBar, Button, Checkbox, EntityIcon, toast } from "@tinyui/react";
import { Archive, Tag } from "lucide-react";
import { useState } from "react";
import { SHOPS } from "./sample";

export function Basic() {
  const [picked, setPicked] = useState<string[]>(["Halden", "Petrichor"]);
  return (
    <div className="relative w-full">
      <ul>
        {SHOPS.slice(0, 7).map((s) => (
          <li key={s.name}>
            <label className="flex h-11 items-center gap-3 border-b border-line px-4 type-control text-ink hover:bg-hover has-data-[state=checked]:bg-picked">
              <Checkbox checked={picked.includes(s.name)} onCheckedChange={(on) => setPicked((p) => (on ? [...p, s.name] : p.filter((n) => n !== s.name)))} />
              <EntityIcon name={s.name} color={s.color} />
              {s.name}
              <span className="ml-auto tabular-nums text-ink-3">${s.sales.toLocaleString("en-US")}</span>
            </label>
          </li>
        ))}
      </ul>
      <ActionBar count={picked.length} onClear={() => setPicked([])}>
        <Button variant="ghost" icon={Tag} onClick={() => toast("Labelled")}>Label</Button>
        <Button variant="ghost" icon={Archive} onClick={() => { toast(`${picked.length} archived`); setPicked([]); }}>Archive</Button>
      </ActionBar>
    </div>
  );
}
