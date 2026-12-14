"use client";

import { SidebarGroup, SidebarItem, SidebarTree } from "@tinyui/react";
import { House, Inbox, Package, RotateCcw, Scale, Store, Truck, Users } from "lucide-react";
import { useState } from "react";

export function Basic() {
  const [page, setPage] = useState("Returns");
  const item = (label: string, icon: typeof House, trailing?: string) => <SidebarItem key={label} as="button" type="button" icon={icon} label={label} trailing={trailing} selected={page === label} onClick={() => setPage(label)} />;
  return (
    <nav aria-label="Store" className="w-60 self-start rounded-panel bg-canvas p-2">
      <SidebarGroup>
        {item("Home", House)}
        {item("Inbox", Inbox, "3")}
      </SidebarGroup>
      <SidebarGroup label="Stores" collapsible>
        <SidebarTree icon={Store} label="Northlane" trailing="18">
          {item("Orders", Package, "12")}
          {item("Shipping", Truck)}
          {item("Returns", RotateCcw, "4")}
          {item("Disputes", Scale, "2")}
          {item("Customers", Users)}
        </SidebarTree>
      </SidebarGroup>
    </nav>
  );
}
