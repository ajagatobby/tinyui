"use client";

import { Button, IconButton, Menu } from "@tinyui/react";
import { Columns3, Copy, Download, Ellipsis, Eye, Mail, Pause } from "lucide-react";
import { useState } from "react";

export function Actions() {
  return (
    <Menu
      trigger={<IconButton icon={Ellipsis} label="Actions for Northlane" variant="outline" />}
      items={[
        { label: "Open store", icon: Eye, shortcut: "O" },
        { label: "Copy domain", icon: Copy },
        { label: "Export", icon: Download, items: [{ label: "CSV" }, { label: "Excel" }, { label: "Email it to me", icon: Mail }] },
        "divider",
        { label: "Pause account", icon: Pause, danger: true },
      ]}
    />
  );
}

export function Checked() {
  const [shown, setShown] = useState(["Health", "Plan"]);
  const flip = (name: string) => setShown((s) => (s.includes(name) ? s.filter((x) => x !== name) : [...s, name]));
  return (
    <Menu
      align="start"
      trigger={<Button icon={Columns3}>Columns</Button>}
      items={["Health", "Status", "Plan", "Sales"].map((name) => ({ label: name, checked: shown.includes(name), onSelect: () => flip(name) }))}
    />
  );
}
