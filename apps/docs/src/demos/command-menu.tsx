"use client";

import { Button, CommandMenu, toast } from "@tinyui/react";
import { CreditCard, House, Plus, Search, Store } from "lucide-react";

export function Basic() {
  return (
    <CommandMenu
      // This app already uses ⌘K for its own search.
      hotkey={false}
      trigger={<Button icon={Search}>Open command menu</Button>}
      groups={[
        { label: "Go to", items: [{ label: "Home", icon: House, onSelect: () => toast("Home") }, { label: "Stores", icon: Store, hint: "1,204", onSelect: () => toast("Stores") }, { label: "Billing", icon: CreditCard, keywords: ["invoice", "plan"], onSelect: () => toast("Billing") }] },
        { label: "Actions", items: [{ label: "Add store", icon: Plus, onSelect: () => toast("Add store") }] },
      ]}
    />
  );
}
