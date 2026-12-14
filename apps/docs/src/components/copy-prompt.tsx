"use client";

import { Button, Swap } from "@tinyui/react";
import { Bot, Check } from "lucide-react";
import { useState } from "react";
import { PROMPT, promptFor } from "@/lib/site";

/** Copies what to paste into an agent: for the whole library, or for one component or block. */
export function CopyPrompt({ name, path, variant = "outline", size, className }: { name?: string; path?: string; variant?: "primary" | "outline"; size?: "lg"; className?: string }) {
  const [done, setDone] = useState(false);
  const Icon = done ? Check : Bot;
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={async () => {
        await navigator.clipboard.writeText(name && path ? promptFor(name, path) : PROMPT);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
    >
      <Swap id={done ? "done" : "copy"}><Icon aria-hidden className="size-3.5" strokeWidth={1.75} /></Swap>
      <span aria-live="polite">{done ? "Copied" : "Copy for your agent"}</span>
    </Button>
  );
}
