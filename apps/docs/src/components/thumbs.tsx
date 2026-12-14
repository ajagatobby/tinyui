import { Avatar, Button, IconButton, Input, Kbd, Score } from "@tinyui/react";
import { CircleCheck, Copy, CreditCard, Ellipsis, House, ListFilter, Pause, RefreshCw, Search, Store, Trash2, Users, X, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Basic as Board } from "@/demos/board";
import { Basic as Colour } from "@/demos/color-picker";
import { Basic as Month } from "@/demos/event-calendar";
import { Basic as Notifications } from "@/demos/inbox";
import { WithPreview } from "@/demos/onboarding";
import { Basic as Prices } from "@/demos/plans";
import { Basic as Rail } from "@/demos/rail";
import { Basic as Tree } from "@/demos/sidebar-tree";

/* Pictures for the index. Anything that opens on click would only show its button there, so these show it open.
 * Nothing here works: the live version is on the component's own page. */
const Pop = ({ className = "", children }: { className?: string; children: ReactNode }) => <div className={`rounded-panel bg-pop shadow-pop ${className}`}>{children}</div>;
const Row = ({ icon: Icon, label, hint, on, bad }: { icon: LucideIcon; label: string; hint?: string; on?: boolean; bad?: boolean }) => (
  <p className={`flex h-7 items-center gap-2 rounded-control px-2 type-control ${bad ? "text-bad-ink" : "text-ink"} ${on ? "bg-hover" : ""}`}>
    <Icon aria-hidden className={`size-4 ${bad ? "" : "text-ink-3"}`} strokeWidth={1.75} />
    {label}
    {hint && <span className="ml-auto"><Kbd>{hint}</Kbd></span>}
  </p>
);
const Title = ({ title, body }: { title: string; body?: string }) => (
  <div>
    <p className="type-title text-ink-strong">{title}</p>
    {body && <p className="mt-1 type-text text-ink-2">{body}</p>}
  </div>
);
const Line = ({ label, value }: { label: string; value: string }) => <div className="grid gap-2 type-control text-ink">{label}<Input readOnly aria-label={label} value={value} /></div>;

export const THUMBS: Record<string, () => ReactNode> = {
  onboarding: () => <div className="w-full overflow-hidden rounded-control border border-line [zoom:0.34]"><WithPreview /></div>,
  // Too tall for a box at full size.
  board: () => <div className="w-[860px] [zoom:0.36]"><Board /></div>,
  "event-calendar": () => <div className="w-[860px] [zoom:0.32]"><Month /></div>,
  plans: () => <div className="w-[780px] [zoom:0.42]"><Prices /></div>,
  inbox: () => <div className="w-96 [zoom:0.5]"><Notifications /></div>,
  "color-picker": () => <div className="[zoom:0.72]"><Colour /></div>,
  "context-menu": () => <Pop className="w-48 p-1"><Row icon={Copy} label="Duplicate" hint="D" on /><Row icon={Pause} label="Pause store" /><div className="my-1 border-t border-line" /><Row icon={Trash2} label="Delete" bad /></Pop>,
  rail: () => <div className="[zoom:0.47]"><Rail /></div>,
  "sidebar-tree": () => <div className="[zoom:0.55]"><Tree /></div>,
  menu: () => (
    <div className="grid justify-items-center gap-1">
      <IconButton icon={Ellipsis} label="Actions" variant="outline" className="bg-hover" />
      <Pop className="w-48 p-1"><Row icon={Copy} label="Copy ID" on /><Row icon={Pause} label="Pause store" /><div className="my-1 border-t border-line" /><Row icon={Trash2} label="Delete" bad /></Pop>
    </div>
  ),
  "command-menu": () => (
    <Pop className="w-full max-w-80">
      <p className="flex h-10 items-center gap-2 border-b border-line px-3 type-control text-ink-4"><Search aria-hidden className="size-4 text-ink-3" strokeWidth={1.75} />Search or run a command</p>
      <div className="p-1.5"><Row icon={House} label="Home" hint="G H" on /><Row icon={Store} label="Stores" hint="G M" /><Row icon={Users} label="Invite someone" /></div>
    </Pop>
  ),
  modal: () => (
    <Pop className="w-full max-w-72 p-4 [zoom:0.85]">
      <div className="mb-5 flex justify-between"><Title title="Add a store" /><X aria-hidden className="size-4 text-ink-3" /></div>
      <Line label="Store name" value="Northlane" />
      <div className="mt-5 flex justify-end gap-2"><Button variant="ghost">Cancel</Button><Button variant="primary">Add store</Button></div>
    </Pop>
  ),
  sheet: () => (
    <div className="relative h-40 w-full max-w-80 overflow-hidden rounded-panel border border-line bg-canvas">
      <div className="grid gap-3 p-4"><span className="h-2.5 w-16 rounded-chip bg-field" /><span className="h-2.5 w-24 rounded-chip bg-field" /><span className="h-2.5 w-20 rounded-chip bg-field" /></div>
      <Pop className="absolute inset-y-2 right-2 w-44 p-3">
        <Title title="Northlane" />
        <div className="mt-3 divide-y divide-line type-small text-ink-3">{[["Plan", "Scale"], ["Owner", "Ines Moreau"], ["Country", "Netherlands"]].map(([k, v]) => <p key={k} className="flex justify-between py-1.5">{k}<span className="text-ink">{v}</span></p>)}</div>
      </Pop>
    </div>
  ),
  "confirm-dialog": () => (
    <Pop className="w-full max-w-72 p-4">
      <Title title="Delete Northlane?" body="This cannot be undone." />
      <div className="mt-5 flex justify-end gap-2"><Button variant="ghost">Cancel</Button><Button variant="dangerSolid">Delete store</Button></div>
    </Pop>
  ),
  popover: () => (
    <div className="grid justify-items-start gap-1.5 [zoom:0.85]">
      <Button icon={ListFilter}>Filter</Button>
      <Pop className="w-64 p-4">
        <Line label="Country" value="Netherlands" />
        <div className="mt-5 flex justify-end gap-2"><Button variant="ghost">Reset</Button><Button variant="primary">Show results</Button></div>
      </Pop>
    </div>
  ),
  tooltip: () => (
    <div className="grid justify-items-center gap-1.5">
      <p className="rounded-inner bg-solid px-2 py-1 type-small text-on-ink">Refresh the numbers</p>
      <IconButton icon={RefreshCw} label="Refresh" variant="outline" />
    </div>
  ),
  "hover-card": () => (
    <div className="grid justify-items-center gap-2">
      <p className="type-text text-ink-2">Paused by <span className="type-control text-ink underline decoration-line-strong underline-offset-3">Ines Moreau</span></p>
      <Pop className="flex w-60 items-center gap-3 p-4"><Avatar name="Ines Moreau" size="lg" /><div className="min-w-0"><p className="type-control text-ink">Ines Moreau</p><p className="mt-1 type-small text-ink-3">Owner of Northlane</p><span className="mt-2 block"><Score value={99} /></span></div></Pop>
    </div>
  ),
  toast: () => (
    <div className="grid w-full max-w-72 gap-2">
      <Pop className="flex items-center gap-2.5 p-3 type-control text-ink-strong"><CircleCheck aria-hidden className="size-4 text-good-ink" strokeWidth={1.75} />Changes saved</Pop>
      <Pop className="flex items-center gap-2.5 p-3 type-control text-ink-strong"><CreditCard aria-hidden className="size-4 text-ink-3" strokeWidth={1.75} />Store paused<span className="ml-auto rounded-control bg-field px-2 py-1 type-small text-ink">Undo</span></Pop>
    </div>
  ),
};
