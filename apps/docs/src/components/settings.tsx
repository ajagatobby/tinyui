"use client";

import { ActionBar, AppShell, Avatar, Badge, Button, buttonClass, ConfirmDialog, Field, Fields, IconButton, Input, LogoPicker, Menu, Meter, MotionList, Reveal, ScrollArea, Select, SettingRow, Sidebar, SidebarBrand, SidebarGroup, SidebarItem, Status, Switch, Table, Td, Th, TimeInput, toast, TopBar, Tr } from "tinyui-react";
import { Bell, CreditCard, Download, Ellipsis, Laptop, ShieldCheck, Smartphone, UserMinus, UserRound, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";

const PAGES: { value: string; label: string; body: string; icon: LucideIcon }[] = [
  { value: "profile", label: "Profile", body: "What your team sees.", icon: UserRound },
  { value: "notifications", label: "Notifications", body: "What we tell you, and when.", icon: Bell },
  { value: "team", label: "Team", body: "Who can work here, and what they can do.", icon: Users },
  { value: "plan", label: "Plan", body: "What you use and what it costs.", icon: CreditCard },
  { value: "security", label: "Security", body: "Where you are signed in.", icon: ShieldCheck },
];

/** Settings of one person and their team. A change to a form waits for Save, a switch works right away. */
export function Settings() {
  const [page, setPage] = useState("profile");
  const now = PAGES.find((p) => p.value === page)!;
  const item = (value: string) => {
    const p = PAGES.find((x) => x.value === value)!;
    return <SidebarItem key={value} href={`#${value}`} icon={p.icon} label={p.label} selected={page === value} onClick={(e) => { e.preventDefault(); setPage(value); }} />;
  };
  return (
    <AppShell
      sidebar={
        // eslint-disable-next-line @next/next/no-img-element
        <Sidebar label="Settings" header={<SidebarBrand logo={<Link href="/components" className="focus-ring rounded-chip"><img src="/icon.svg" alt="Back to all components" className="size-5 rounded-chip" /></Link>} name="Fernway" />}>
          <SidebarGroup label="You">{["profile", "notifications", "security"].map(item)}</SidebarGroup>
          <SidebarGroup label="Fernway">{["team", "plan"].map(item)}</SidebarGroup>
        </Sidebar>
      }
    >
      <TopBar parent="Settings" title={now.label} />
      <ScrollArea className="min-h-0 flex-1">
        <div className="mx-auto w-full max-w-2xl px-5 pt-8 pb-20 md:pt-12">
          <h2 className="type-page text-ink-strong">{now.label}</h2>
          <p className="mt-1 mb-8 type-text text-ink-2">{now.body}</p>
          {/* All of them stay, so what you typed is still there when you come back. */}
          {([["profile", <Profile key="p" />], ["notifications", <Notifications key="n" />], ["team", <Team key="t" />], ["plan", <Plan key="b" />], ["security", <Security key="s" />]] as [string, ReactNode][]).map(([value, content]) => <div key={value} hidden={page !== value}>{content}</div>)}
        </div>
      </ScrollArea>
    </AppShell>
  );
}

const Heading = ({ children }: { children: ReactNode }) => <h3 className="mt-10 mb-2 type-title text-ink-strong">{children}</h3>;

const START = { name: "Ines Moreau", email: "ines@fernway.example", role: "Trip planner", language: "en", photo: "" };
function Profile() {
  const [saved, setSaved] = useState(START);
  const [form, setForm] = useState(START);
  const [busy, setBusy] = useState(false);
  const set = (change: Partial<typeof START>) => setForm({ ...form, ...change });
  const changes = (Object.keys(START) as (keyof typeof START)[]).filter((k) => form[k] !== saved[k]).length;
  const save = () => {
    setBusy(true);
    // Your own request goes here.
    setTimeout(() => {
      setSaved(form);
      setBusy(false);
      toast.success("Profile saved");
    }, 700);
  };
  return (
    <form onSubmit={(e) => { e.preventDefault(); if (changes && form.name.trim()) save(); }}>
      <Fields>
        <LogoPicker label="Your photo" name={form.name} src={form.photo || undefined} onFile={(f) => set({ photo: URL.createObjectURL(f) })} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" error={form.name.trim() ? undefined : "Your team needs a name to find you by"}>{(p) => <Input {...p} autoComplete="name" value={form.name} onChange={(e) => set({ name: e.target.value })} />}</Field>
          <Field label="What you do" optional>{(p) => <Input {...p} value={form.role} onChange={(e) => set({ role: e.target.value })} />}</Field>
        </div>
        <Field label="Email" hint="We send a link to the new address before it changes.">{(p) => <Input {...p} type="email" autoComplete="email" value={form.email} onChange={(e) => set({ email: e.target.value })} />}</Field>
        <Field label="Language">{(p) => <Select {...p} size="lg" label="Language" value={form.language} onChange={(language) => set({ language })} options={[{ value: "en", label: "English" }, { value: "fr", label: "Français" }, { value: "de", label: "Deutsch" }, { value: "nl", label: "Nederlands" }]} />}</Field>
      </Fields>
      <div className="h-24" />
      <ActionBar count={changes} noun={changes === 1 ? "change" : "changes"} onClear={() => setForm(saved)}>
        <Button type="submit" variant="primary" loading={busy} disabled={!form.name.trim()}>Save</Button>
      </ActionBar>
    </form>
  );
}

function Notifications() {
  const [quiet, setQuiet] = useState(true);
  const [from, setFrom] = useState("22:00");
  const [to, setTo] = useState("07:30");
  return (
    <>
      <SettingRow title="New bookings" body="As soon as somebody books a trip."><Switch aria-label="New bookings" defaultChecked /></SettingRow>
      <SettingRow title="Mentions" body="When a colleague writes your name."><Switch aria-label="Mentions" defaultChecked /></SettingRow>
      <SettingRow title="Weekly summary" body="Every Monday, by email."><Switch aria-label="Weekly summary" /></SettingRow>
      <SettingRow title="Quiet hours" body="We keep everything for later, except a cancelled trip."><Switch aria-label="Quiet hours" checked={quiet} onCheckedChange={setQuiet} /></SettingRow>
      <Reveal open={quiet}>
        <div className="flex gap-5 pt-4">
          <Field label="From">{(p) => <TimeInput {...p} label="From" value={from} onChange={setFrom} />}</Field>
          <Field label="Until">{(p) => <TimeInput {...p} label="Until" value={to} onChange={setTo} />}</Field>
        </div>
      </Reveal>
    </>
  );
}

type Person = { name: string; email: string; role: string; waiting?: boolean };
const PEOPLE: Person[] = [
  { name: "Ines Moreau", email: "ines@fernway.example", role: "owner" },
  { name: "Tom Okafor", email: "tom@fernway.example", role: "editor" },
  { name: "Priya Nair", email: "priya@fernway.example", role: "editor" },
  { name: "Sam Reyes", email: "sam@fernway.example", role: "viewer", waiting: true },
];
const ROLES = [{ value: "editor", label: "Can edit" }, { value: "viewer", label: "Can look" }];
function Team() {
  const [people, setPeople] = useState(PEOPLE);
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const invite = () => {
    const next = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(next)) return setError("Enter a full email address, like ana@fernway.example");
    if (people.some((p) => p.email === next)) return setError("This person is already in the team");
    setPeople([...people, { name: next.split("@")[0].replace(/^./, (c) => c.toUpperCase()), email: next, role: "editor", waiting: true }]);
    setEmail("");
    toast.success(`Invitation sent to ${next}`);
  };
  const remove = (person: Person) => {
    const before = people;
    setPeople(people.filter((p) => p.email !== person.email));
    toast(`${person.name} was removed`, { action: { label: "Undo", onClick: () => setPeople(before) } });
  };
  return (
    <>
      <form noValidate onSubmit={(e) => { e.preventDefault(); invite(); }}>
        <Field label="Invite by email" error={error}>
          {(p) => <Input {...p} type="email" autoComplete="off" placeholder="ana@fernway.example" value={email} onChange={(e) => { setEmail(e.target.value); setError(undefined); }} className="pr-1" after={<Button type="submit" size="sm" variant="ghost">Invite</Button>} />}
        </Field>
      </form>
      <Heading>{people.length} people</Heading>
      <MotionList items={people} getKey={(p) => p.email}>
        {(p) => (
          <div className="flex min-h-14 items-center gap-3 border-b border-line py-2">
            <Avatar name={p.name} />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 type-control text-ink"><span className="truncate">{p.name}</span>{p.waiting && <Badge tone="warn">Invited</Badge>}</p>
              <p className="truncate type-text text-ink-3">{p.email}</p>
            </div>
            {p.role === "owner" ? (
              <span className="type-control text-ink-3">Owner</span>
            ) : (
              <>
                <Select label={`What ${p.name} can do`} value={p.role} onChange={(role) => setPeople(people.map((x) => (x.email === p.email ? { ...x, role } : x)))} options={ROLES} />
                <Menu trigger={<IconButton icon={Ellipsis} label={`More for ${p.name}`} />} items={[{ label: "Remove from team", icon: UserMinus, danger: true, onSelect: () => remove(p) }]} />
              </>
            )}
          </div>
        )}
      </MotionList>
    </>
  );
}

const INVOICES = [["1 Dec 2026", "$59.00", "Paid"], ["1 Nov 2026", "$59.00", "Paid"], ["1 Oct 2026", "$59.00", "Returned"], ["1 Sep 2026", "$19.00", "Paid"]];
function Plan() {
  return (
    <>
      <div className="rounded-panel border border-line p-5">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="type-title text-ink-strong">Growth</p>
            <p className="mt-1 type-text text-ink-2">$59 a month. The next invoice is on 1 January.</p>
          </div>
          <Link href="/examples/pricing" className={buttonClass("outline")}>Change plan</Link>
        </div>
        <Meter label="Bookings this month" max={2000} parts={[{ name: "Website", value: 840 }, { name: "Partners", value: 310 }, { name: "Phone", value: 95 }]} note="755 left" />
      </div>
      <Heading>How you pay</Heading>
      <SettingRow title="Visa ending in 6411" body="Expires in March 2028."><Button onClick={() => toast("This is where your payment form opens")}>Change card</Button></SettingRow>
      <Heading>Invoices</Heading>
      <Table label="Invoices">
        <thead><tr><Th>Date</Th><Th className="w-full">Status</Th><Th align="right">Amount</Th><Th><span className="sr-only">Download</span></Th></tr></thead>
        <tbody>
          {INVOICES.map(([date, amount, status]) => (
            <Tr key={date}>
              <Td>{date}</Td>
              <Td><Status tone={status === "Paid" ? "good" : "neutral"}>{status}</Status></Td>
              <Td align="right">{amount}</Td>
              <Td><IconButton icon={Download} label={`Download the invoice of ${date}`} onClick={() => toast("This is where the download starts")} /></Td>
            </Tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}

const PLACES = [
  { id: "mac", name: "MacBook, Chrome", where: "Lisbon, now", icon: Laptop, here: true },
  { id: "phone", name: "iPhone, Fernway app", where: "Lisbon, 2 hours ago", icon: Smartphone },
  { id: "old", name: "Windows, Edge", where: "Porto, 12 November", icon: Laptop },
];
function Security() {
  const [places, setPlaces] = useState(PLACES);
  return (
    <>
      <SettingRow title="Ask for a code" body="After your password, from an app on your phone."><Switch aria-label="Ask for a code" defaultChecked /></SettingRow>
      <Heading>Where you are signed in</Heading>
      <MotionList items={places} getKey={(p) => p.id}>
        {({ id, name, where, icon: Icon, here }) => (
          <div className="flex min-h-14 items-center gap-3 border-b border-line py-2">
            <Icon aria-hidden className="size-5 text-ink-3" strokeWidth={1.5} />
            <div className="min-w-0 flex-1">
              <p className="type-control text-ink">{name}</p>
              <p className="type-text text-ink-3">{where}</p>
            </div>
            {here ? <Status tone="good">This one</Status> : <Button aria-label={`Sign out on ${name}`} onClick={() => setPlaces(places.filter((p) => p.id !== id))}>Sign out</Button>}
          </div>
        )}
      </MotionList>
      <Heading>Delete your account</Heading>
      <SettingRow title="This cannot be undone" body="Your trips stay with the team. Your profile and messages go.">
        <ConfirmDialog danger trigger={<Button variant="danger">Delete account</Button>} title="Delete your account?" body="Your profile and your messages are removed. This cannot be undone." action="Delete account" onConfirm={() => toast("Nothing was deleted: this is an example")} />
      </SettingRow>
    </>
  );
}
