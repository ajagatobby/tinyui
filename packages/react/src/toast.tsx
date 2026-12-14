"use client";

import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import { Toaster as Sonner } from "sonner";
import { Spinner } from "./button.tsx";

/* Confirms what just happened. Put one <Toaster /> in the app's layout, then call toast("Saved"). An undo goes in
 * `action`. Errors that need fixing belong next to the field, not here. */
export { toast } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      gap={8}
      offset={16}
      icons={{
        success: <CircleCheck className="size-4 text-good-ink" strokeWidth={1.75} />,
        error: <CircleAlert className="size-4 text-bad-ink" strokeWidth={1.75} />,
        warning: <TriangleAlert className="size-4 text-warn-ink" strokeWidth={1.75} />,
        info: <Info className="size-4 text-ink-3" strokeWidth={1.75} />,
        loading: <Spinner className="size-4 text-ink-3" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "flex w-full items-center gap-2.5 rounded-panel bg-pop p-3 shadow-pop sm:w-84",
          icon: "shrink-0",
          content: "min-w-0 flex-1",
          title: "type-control text-ink-strong",
          description: "mt-0.5 type-text leading-4.5! text-ink-2",
          actionButton: "focus-ring h-6 shrink-0 cursor-pointer rounded-control bg-field px-2 type-small text-ink hover:bg-selected",
        },
      }}
    />
  );
}
