"use client";

import { ContextMenu, toast, type MenuItem } from "@tinyui/react";
import { Copy, FileText, FolderInput, Pencil, Trash2 } from "lucide-react";

const ITEMS: MenuItem[] = [
  { label: "Rename", icon: Pencil, shortcut: "R", onSelect: () => toast("Rename") },
  { label: "Duplicate", icon: Copy, shortcut: "D", onSelect: () => toast("Duplicated") },
  { label: "Move to", icon: FolderInput, items: [{ label: "Invoices" }, { label: "Reports" }, { label: "Archive" }] },
  "divider",
  { label: "Delete", icon: Trash2, danger: true, onSelect: () => toast("Deleted") },
];

export function Basic() {
  return (
    <ContextMenu items={ITEMS}>
      <div tabIndex={0} className="focus-ring flex w-64 items-center gap-3 rounded-panel border border-line-strong p-4 select-none data-[state=open]:border-accent">
        <FileText aria-hidden className="size-5 text-ink-3" strokeWidth={1.5} />
        <span className="type-control text-ink">November report<span className="mt-0.5 block text-ink-3">Right click here</span></span>
      </div>
    </ContextMenu>
  );
}
