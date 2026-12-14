"use client";

import { Button, IconButton, MotionList } from "@tinyui/react";
import { Plus, X } from "lucide-react";
import { useState } from "react";

export function Basic() {
  const all = ["Northlane", "Halden", "Petrichor", "Loomwell", "Solvei"];
  const [shops, setShops] = useState(all.slice(0, 3));
  const next = all.find((s) => !shops.includes(s));
  return (
    <div className="w-full max-w-xs">
      <MotionList items={shops} getKey={(s) => s}>
        {(s) => (
          <div className="flex h-9 items-center justify-between type-control text-ink">
            {s}
            <IconButton icon={X} label={`Remove ${s}`} onClick={() => setShops(shops.filter((x) => x !== s))} />
          </div>
        )}
      </MotionList>
      <Button icon={Plus} disabled={!next} onClick={() => next && setShops([...shops, next])} className="mt-2">Add store</Button>
    </div>
  );
}
