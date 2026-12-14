"use client";

import { Button, MailArrival } from "@tinyui/react";
import { Store } from "lucide-react";
import { useState } from "react";

export function Basic() {
  const [count, setCount] = useState(1);
  return (
    <div className="grid w-full max-w-111 justify-items-start gap-4">
      <MailArrival
        className="w-full"
        count={count}
        logo={<span className="grid size-8 place-items-center rounded-control bg-solid text-on-ink"><Store className="size-4" strokeWidth={1.75} /></span>}
        subject="Confirm your email for Northlane"
        preview="Tap the button to finish setting up your store."
      />
      <Button onClick={() => setCount(count + 1)}>Send it again</Button>
    </div>
  );
}
