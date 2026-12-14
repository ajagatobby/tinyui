"use client";

import { AppShell, Avatar, Badge, Button, CommandMenu, EmptyState, Kbd, NameCell, PanelGrid, Rail, RailDivider, RailItem, ScrollArea, Sidebar, SidebarBrand, SidebarGroup, SidebarItem, SidebarTree, type Stage, StageStrip, Status, Table, Tabs, Td, Th, type Tone, TopBar, Tr } from "@tinyui/react";
import { Stat } from "@tinyui/react/charts";
import { ChartColumn, ChartPie, CreditCard, House, Inbox, Package, Plus, RotateCcw, Scale, Search, Settings, Store, Tag, Truck, UserRound, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Basic as AdBudget } from "@/demos/split-columns";
import { Stacked } from "@/demos/area-chart";

type Task = { id: string; what: string; stage: string; who: string; due: string };
const TASKS: Task[] = [
  { id: "D-2041", what: "Parcel never arrived", stage: "reply", who: "Ines Moreau", due: "14 Dec" },
  { id: "D-2038", what: "Charged twice", stage: "reply", who: "Tom Okafor", due: "14 Dec" },
  { id: "D-2036", what: "Wrong size sent", stage: "proof", who: "Priya Nair", due: "18 Dec" },
  { id: "D-2031", what: "Card holder does not know us", stage: "proof", who: "Priya Nair", due: "18 Dec" },
  { id: "D-2029", what: "Refund not received", stage: "proof", who: "Priya Nair", due: "19 Dec" },
  { id: "D-2017", what: "Item not as described", stage: "bank", who: "Tom Okafor", due: "9 Feb" },
];
const KINDS: { value: string; title: string; note: string; tone: Tone }[] = [
  { value: "reply", title: "Needs a reply", note: "Due 14 Dec", tone: "bad" },
  { value: "proof", title: "Waiting for proof", note: "Due 18 Dec", tone: "warn" },
  { value: "bank", title: "With the bank", note: "Up to 60 days", tone: "fair" },
  { value: "won", title: "Won", note: "None this week", tone: "good" },
];
const STAGES: Stage[] = KINDS.map((k) => {
  const own = TASKS.filter((t) => t.stage === k.value);
  return { ...k, count: own.length, of: TASKS.length, people: [...new Set(own.map((t) => t.who))].map((name) => ({ name })) };
});

function Summary() {
  const [stage, setStage] = useState<string | null>(null);
  const rows = TASKS.filter((t) => !stage || t.stage === stage);
  return (
    // Measured by its own width, not the screen: it also runs in a window.
    <div className="@container grid grid-cols-1 gap-8 pb-8">
      <section aria-labelledby="today" className="grid gap-3">
        <h2 id="today" className="type-control text-ink-strong">Today</h2>
        <PanelGrid className="overflow-hidden rounded-panel border border-line @md:grid-cols-2 @2xl:grid-cols-4">
          <Stat label="Orders to ship" value="15" icon={Package} change={3} unit="" note="since yesterday" help="Paid orders that have no tracking number yet." />
          <Stat label="Returns" value="4" icon={RotateCcw} change={-2} unit="" goodWhen="down" note="this week" />
          <Stat label="Open disputes" value="6" icon={Scale} change={1} unit="" goodWhen="down" note="this week" help="Chargebacks that are not settled yet." />
          <Stat label="Sales" value="$18,420" icon={CreditCard} change={8.2} note="from yesterday" />
        </PanelGrid>
      </section>
      <section aria-labelledby="disputes" className="grid grid-cols-1 gap-3">
        <h2 id="disputes" className="type-control text-ink-strong">Disputes</h2>
        <div className="overflow-hidden rounded-panel border border-line">
          <StageStrip label="Filter disputes by stage" stages={STAGES} value={stage} onChange={setStage} className="border-b border-line" />
          {rows.length ? (
            <Table label="Disputes by due date">
              <thead><tr><Th>Dispute</Th><Th>Stage</Th><Th>Owner</Th><Th align="right">Due</Th></tr></thead>
              <tbody>
                {rows.map((t) => {
                  const kind = KINDS.find((k) => k.value === t.stage);
                  return (
                    <Tr key={t.id}>
                      <Td><span className="mr-2.5 tabular-nums text-ink-3">{t.id}</span>{t.what}</Td>
                      <Td><Status tone={kind?.tone ?? "neutral"}>{kind?.title}</Status></Td>
                      <Td><NameCell icon={<Avatar name={t.who} size="sm" />}>{t.who}</NameCell></Td>
                      <Td align="right">{t.due}</Td>
                    </Tr>
                  );
                })}
              </tbody>
            </Table>
          ) : (
            <EmptyState icon={Scale} title="Nothing won yet this week" body="Disputes show up here once the bank decides for you." action={<Button onClick={() => setStage(null)}>Show all disputes</Button>} />
          )}
        </div>
      </section>
      <section aria-labelledby="money" className="grid gap-3">
        <h2 id="money" className="type-control text-ink-strong">Money</h2>
        <PanelGrid className="overflow-hidden rounded-panel border border-line @2xl:grid-cols-2">
          <div className="grid min-w-0"><AdBudget /></div>
          <div className="grid min-w-0"><Stacked /></div>
        </PanelGrid>
      </section>
    </div>
  );
}

/** A whole product screen: rail, sidebar with a tree, tabs, figures, a filter strip and charts. `embedded` is for a
 * window inside another page, which has its own ⌘K. */
export function Workspace({ embedded }: { embedded?: boolean }) {
  const [area, setArea] = useState("Store");
  const [page, setPage] = useState("Your work");
  const areas = (list: { label: string; icon: typeof House; unread?: boolean }[]) => list.map((a) => <RailItem key={a.label} as="button" type="button" {...a} unread={a.unread && area !== a.label} selected={area === a.label} onClick={() => setArea(a.label)} />);
  const item = (label: string, icon: typeof House, trailing?: string) => <SidebarItem key={label} as="button" type="button" icon={icon} label={label} trailing={trailing} selected={page === label} onClick={() => setPage(label)} />;
  return (
    <AppShell
      rail={
        <Rail
          logo={
            <Link href="/components" aria-label="Back to all components" className="focus-ring rounded-inner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.svg" alt="" className="size-6 rounded-inner" />
            </Link>
          }
          footer={<>{areas([{ label: "Settings", icon: Settings }])}<span className="grid size-8 place-items-center"><Avatar name="Ines Moreau" /></span></>}
        >
          {areas([{ label: "Store", icon: Store }, { label: "Inbox", icon: Inbox, unread: true }])}
          <RailDivider />
          {areas([{ label: "Customers", icon: Users }, { label: "Discounts", icon: Tag }, { label: "Reports", icon: ChartColumn }])}
        </Rail>
      }
      sidebar={
        <Sidebar header={<><SidebarBrand logo={null} name={area} /><Button icon={Plus} className="w-full">New order</Button></>}>
          <SidebarGroup>
            {item("Home", House)}
            {item("Your work", UserRound, "12")}
          </SidebarGroup>
          <SidebarGroup label="Stores" collapsible>
            <SidebarTree icon={Store} label="Northlane" trailing="25">
              {item("Orders", Package, "15")}
              {item("Shipping", Truck)}
              {item("Returns", RotateCcw, "4")}
              {item("Disputes", Scale, "6")}
            </SidebarTree>
            <SidebarTree icon={Store} label="Petrichor" defaultOpen={false}>
              {item("Petrichor orders", Package)}
              {item("Petrichor returns", RotateCcw)}
            </SidebarTree>
          </SidebarGroup>
        </Sidebar>
      }
    >
      <TopBar parent="Northlane" title={page} badge={<span className="flex max-sm:hidden"><Badge>Sample data</Badge></span>}>
        <CommandMenu
          hotkey={!embedded}
          placeholder="Search orders, customers and pages"
          trigger={
            <button type="button" className="focus-ring flex h-7 items-center gap-1.5 rounded-control bg-field px-2 type-control text-ink-3 transition-colors hover:text-ink sm:w-56">
              <Search aria-hidden className="size-3.5" strokeWidth={1.75} />
              Search
              {!embedded && <span className="ml-auto max-sm:hidden"><Kbd>⌘K</Kbd></span>}
            </button>
          }
          groups={[{ label: "Pages", items: [["Home", House], ["Your work", UserRound], ["Orders", Package], ["Returns", RotateCcw], ["Disputes", Scale]].map(([label, icon]) => ({ label: label as string, icon: icon as typeof House, onSelect: () => setPage(label as string) })) }]}
        />
      </TopBar>
      <ScrollArea className="flex-1">
        <Tabs
          label={page}
          className="[&>[role=tablist]]:px-4 [&>[role=tabpanel]]:px-4"
          items={[
            { value: "summary", label: "Summary", icon: ChartPie, content: <Summary /> },
            { value: "orders", label: "Orders", icon: Package, count: 12, content: <EmptyState icon={Package} title="Orders go here" body="This example only fills in the summary." /> },
            { value: "team", label: "Team", icon: Users, content: <EmptyState icon={Users} title="Your team goes here" body="This example only fills in the summary." /> },
          ]}
        />
      </ScrollArea>
    </AppShell>
  );
}
