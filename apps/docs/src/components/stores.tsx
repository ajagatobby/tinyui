"use client";

import { Badge, Button, Checkbox, Details, EmptyState, EntityIcon, HoverCard, IconButton, Menu, NameCell, Score, SearchInput, Select, Status, Table, Td, Th, Tr, type Tone } from "@tinyui/react";
import { Sparkline } from "@tinyui/react/charts";
import { ChartNoAxesColumn, CircleDot, Copy, CreditCard, Ellipsis, Eye, Globe, Pause, SearchX, Users, Wallet } from "lucide-react";
import { useState } from "react";
import { SHOPS, type Shop } from "@/demos/sample";

const TONE: Record<Shop["status"], Tone> = { Active: "good", Trial: "fair", "Past due": "bad", Paused: "neutral" };
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function Stores() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [picked, setPicked] = useState<string[]>([]);
  const shops = SHOPS.filter((s) => s.name.toLowerCase().includes(query.trim().toLowerCase()) && (status === "all" || s.status === status));
  const shownPicked = shops.filter((s) => picked.includes(s.name));
  const all = shops.length > 0 && shownPicked.length === shops.length;

  return (
    <>
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-line px-3 py-2">
        <SearchInput label="Search stores" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Select label="Status" value={status} onChange={setStatus} options={[{ value: "all", label: "All statuses" }, ...Object.keys(TONE).map((s) => ({ value: s, label: s }))]} />
        <span className="ml-auto type-control tabular-nums text-ink-3">{shownPicked.length ? `${shownPicked.length} selected` : `${shops.length} stores`}</span>
      </div>
      {shops.length === 0 ? (
        <EmptyState icon={SearchX} title="No stores match" body="Try another name or status." action={<Button onClick={() => { setQuery(""); setStatus("all"); }}>Clear filters</Button>} />
      ) : (
        <Table label="Stores">
          <thead>
            <tr>
              <Th className="w-64">
                <Checkbox aria-label="Select all stores" checked={all ? true : shownPicked.length ? "indeterminate" : false} onCheckedChange={() => setPicked(all ? [] : shops.map((s) => s.name))} />
                Store
              </Th>
              <Th icon={ChartNoAxesColumn}>Health</Th>
              <Th icon={CircleDot}>Status</Th>
              <Th icon={CreditCard}>Plan</Th>
              <Th icon={Wallet} align="right">Sales, 30 days</Th>
              <Th className="w-full"><span className="sr-only">Actions</span></Th>
            </tr>
          </thead>
          <tbody>
            {shops.map((s) => (
              <Tr key={s.name} selected={picked.includes(s.name)}>
                <Td>
                  <NameCell
                    unread={s.unread}
                    icon={
                      <>
                        <Checkbox aria-label={`Select ${s.name}`} checked={picked.includes(s.name)} onCheckedChange={() => setPicked((p) => (p.includes(s.name) ? p.filter((x) => x !== s.name) : [...p, s.name]))} />
                        <EntityIcon name={s.name} color={s.color} />
                      </>
                    }
                  >
                    <HoverCard trigger={<button type="button" className="focus-ring rounded-[4px] decoration-ink-4 decoration-dotted underline-offset-4 hover:underline">{s.name}</button>}>
                      <ShopCard shop={s} />
                    </HoverCard>
                  </NameCell>
                </Td>
                <Td><Score value={s.score} label={`${s.name} health`} /></Td>
                <Td><Status tone={TONE[s.status]}>{s.status}</Status></Td>
                <Td><Badge>{s.plan}</Badge></Td>
                <Td align="right">{money(s.sales)}</Td>
                <Td className="text-right">
                  <Menu
                    trigger={<IconButton icon={Ellipsis} label={`Actions for ${s.name}`} />}
                    items={[{ label: "Open store", icon: Eye }, { label: "Copy domain", icon: Copy, onSelect: () => navigator.clipboard.writeText(s.domain) }, "divider", { label: "Pause account", icon: Pause, danger: true }]}
                  />
                </Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
}

function ShopCard({ shop }: { shop: Shop }) {
  const up = shop.change >= 0;
  return (
    <>
      <div className="flex items-center gap-2.5">
        <span aria-hidden style={{ background: shop.color }} className="grid size-8 place-items-center rounded-control type-control text-white">{shop.name.charAt(0)}</span>
        <div>
          <p className="type-control text-ink-strong">{shop.name}</p>
          <p className="mt-0.5 type-small text-ink-3">{shop.domain}</p>
        </div>
      </div>
      <div className="mt-2">
        <Details
          items={[
            { label: "Country", value: <span className="inline-flex items-center gap-1.5"><Globe aria-hidden className="size-3.5 text-ink-3" strokeWidth={1.75} />{shop.country}</span> },
            { label: "Team", value: <span className="inline-flex items-center gap-1.5"><Users aria-hidden className="size-3.5 text-ink-3" strokeWidth={1.75} />{shop.staff}</span> },
            { label: "Sales, 30 days", value: <span className="inline-flex items-center gap-1.5 type-code">{money(shop.sales)}<span className={up ? "text-good-ink" : "text-bad-ink"}>{up ? "+" : ""}{shop.change}%</span></span> },
          ]}
        />
      </div>
      <div className="mt-2"><Sparkline values={shop.trend} tone={up ? "good" : "bad"} label={`Sales trend, ${up ? "up" : "down"} ${Math.abs(shop.change)}%`} /></div>
    </>
  );
}
