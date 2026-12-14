"use client";

import { Avatar, Rail, RailDivider, RailItem, Sidebar, SidebarGroup, SidebarItem, SidebarTitle } from "@tinyui/react";
import { ChartColumn, CreditCard, Funnel, Inbox, LayoutDashboard, Megaphone, Settings, ShoppingBag, Store, Tag, Users } from "lucide-react";
import { useState } from "react";

const AREAS = [{ label: "Store", icon: Store }, { label: "Inbox", icon: Inbox, unread: true }, { label: "Customers", icon: Users }, { label: "Discounts", icon: Tag }, { label: "Reports", icon: ChartColumn }];

export function Basic() {
  const [area, setArea] = useState("Store");
  return (
    <div className="h-88 rounded-panel border border-line bg-canvas">
      <Rail
        label="Demo areas"
        // eslint-disable-next-line @next/next/no-img-element
        logo={<img src="/icon.svg" alt="tinyui" className="size-6 rounded-inner" />}
        footer={<><RailItem as="button" type="button" icon={Settings} label="Settings" selected={area === "Settings"} onClick={() => setArea("Settings")} /><Avatar name="Ines Moreau" /></>}
      >
        {AREAS.slice(0, 2).map((a) => <RailItem key={a.label} as="button" type="button" {...a} unread={a.unread && area !== a.label} selected={area === a.label} onClick={() => setArea(a.label)} />)}
        <RailDivider />
        {AREAS.slice(2).map((a) => <RailItem key={a.label} as="button" type="button" {...a} selected={area === a.label} onClick={() => setArea(a.label)} />)}
      </Rail>
    </div>
  );
}

const PAGES: Record<string, { label?: string; pages: { label: string; icon: typeof Store }[] }[]> = {
  Store: [
    { pages: [{ label: "Overview", icon: LayoutDashboard }, { label: "Orders", icon: ShoppingBag }] },
    { label: "Shoppers", pages: [{ label: "Funnel", icon: Funnel }, { label: "Traffic", icon: Megaphone }] },
    { label: "Money", pages: [{ label: "Payments", icon: CreditCard }] },
  ],
  Customers: [{ pages: [{ label: "All customers", icon: Users }, { label: "Groups", icon: Tag }] }],
};

export function WithSidebar() {
  const [area, setArea] = useState("Store");
  const [page, setPage] = useState("Overview");
  return (
    <div className="flex h-88 w-76 max-w-full rounded-panel border border-line bg-canvas">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <Rail label="Areas beside a sidebar" logo={<img src="/icon.svg" alt="tinyui" className="size-6 rounded-inner" />}>
        <RailItem as="button" type="button" icon={Store} label="Store" note="2 to check" unread selected={area === "Store"} onClick={() => { setArea("Store"); setPage("Overview"); }} />
        <RailItem as="button" type="button" icon={Users} label="Customers" selected={area === "Customers"} onClick={() => { setArea("Customers"); setPage("All customers"); }} />
      </Rail>
      <div className="min-w-0 flex-1 border-l border-line">
        <Sidebar label="Demo pages" header={<SidebarTitle title={area} />}>
          {PAGES[area].map((g) => (
            <SidebarGroup key={area + g.label} label={g.label} collapsible={!!g.label}>
              {g.pages.map((p) => <SidebarItem key={p.label} as="button" type="button" icon={p.icon} label={p.label} selected={page === p.label} onClick={() => setPage(p.label)} />)}
            </SidebarGroup>
          ))}
        </Sidebar>
      </div>
    </div>
  );
}
