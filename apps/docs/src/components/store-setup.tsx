"use client";

import { AppPreview, Avatar, Button, CheckCards, Field, Input, LogoPicker, MotionList, Onboarding, OnboardingStep } from "@tinyui/react";
import { ChartColumn, CircleUser, CreditCard, House, Inbox, Package, Repeat, Settings, ShieldAlert, ShoppingCart, TrendingUp, Users, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const TOOLS = [
  { value: "checkout", label: "Checkout", body: "Your own pay page", icon: CreditCard },
  { value: "add-ons", label: "Add-ons", body: "Offers after paying", icon: TrendingUp },
  { value: "carts", label: "Cart recovery", body: "Win back lost orders", icon: ShoppingCart },
  { value: "subscriptions", label: "Subscriptions", body: "Repeat orders", icon: Repeat },
  { value: "analytics", label: "Analytics", body: "Sales and margins", icon: ChartColumn },
  { value: "disputes", label: "Disputes", body: "Answer chargebacks", icon: ShieldAlert },
];
const nameOf = (email: string) => email.split("@")[0].split(/[._-]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ") || email;

/** A whole setup, start to finish. Nothing is saved or sent. */
export function StoreSetup() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [logo, setLogo] = useState<string>();
  const [tools, setTools] = useState(["checkout"]);
  const [email, setEmail] = useState("");
  const [team, setTeam] = useState<string[]>([]);
  const [error, setError] = useState<string>();
  const go = (to: number) => {
    setError(undefined);
    setStep(to);
  };
  const invite = () => {
    const next = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(next)) return setError("Enter a full email address, like ana@northlane.example");
    if (team.includes(next)) return setError("This person is already on the list");
    setTeam([...team, next]);
    setEmail("");
    setError(undefined);
  };

  return (
    <Onboarding
      className="min-h-dvh"
      step={step}
      total={3}
      // eslint-disable-next-line @next/next/no-img-element
      logo={<Link href="/components" className="focus-ring rounded-chip"><img src="/icon.svg" alt="Back to all components" className="size-6" /></Link>}
      preview={
        <AppPreview
          name={name}
          logo={logo}
          pageIcon={House}
          groups={[
            { items: [{ id: "home", label: "Home", icon: House }, { id: "orders", label: "Orders", icon: Inbox, trailing: "2" }, { id: "products", label: "Products", icon: Package }, { id: "customers", label: "Customers", icon: Users }, { id: "settings", label: "Settings", icon: Settings }] },
            { label: "Sell", items: TOOLS.filter((t) => tools.includes(t.value)).map((t) => ({ id: t.value, label: t.label, icon: t.icon })) },
            { label: "Team", items: team.map((t) => ({ id: t, label: nameOf(t), icon: CircleUser })) },
          ]}
        />
      }
    >
      {step === 1 && (
        <OnboardingStep title="Name your store." body="This is how your team and your customers will see it." onSubmit={() => (name.trim() ? go(2) : setError("Give your store a name to continue"))}>
          <LogoPicker label="Store logo" src={logo} name={name} onFile={(f) => setLogo(URL.createObjectURL(f))} />
          <Field label="Name" error={error}>
            {(p) => <Input {...p} autoComplete="organization" placeholder="Northlane" value={name} onChange={(e) => { setName(e.target.value); setError(undefined); }} />}
          </Field>
        </OnboardingStep>
      )}
      {step === 2 && (
        <OnboardingStep title="Choose what you need." body="You can switch these on and off at any time." onSubmit={() => go(3)} onBack={() => go(1)}>
          <CheckCards label="Tools" options={TOOLS} value={tools} onChange={setTools} className="sm:grid-cols-2" />
        </OnboardingStep>
      )}
      {step === 3 && (
        <OnboardingStep title="Invite your team." body="They get an email with a link to join." action="Finish" onSubmit={() => (email.trim() ? invite() : go(4))} onBack={() => go(2)} onSkip={team.length ? undefined : () => go(4)}>
          <div>
            <Field label="Email" error={error}>
              {(p) => <Input {...p} type="email" autoComplete="off" placeholder="ana@northlane.example" value={email} onChange={(e) => { setEmail(e.target.value); setError(undefined); }} className="pr-1" after={<Button size="sm" variant="ghost" onClick={invite}>Add</Button>} />}
            </Field>
            <MotionList items={team} getKey={(t) => t} className={team.length ? "pt-3" : undefined}>
              {(t) => (
                <div className="flex h-10 items-center gap-2.5 type-control text-ink">
                  <Avatar name={nameOf(t)} size="sm" />
                  <span className="min-w-0 flex-1 truncate">{t}</span>
                  <button type="button" aria-label={`Remove ${t}`} onClick={() => setTeam(team.filter((x) => x !== t))} className="focus-ring grid size-6 place-items-center rounded-chip text-ink-3 hover:bg-hover hover:text-ink"><X aria-hidden className="size-3.5" /></button>
                </div>
              )}
            </MotionList>
          </div>
        </OnboardingStep>
      )}
      {step === 4 && (
        <OnboardingStep title={`${name.trim()} is ready.`} body="Connect a payment provider to take your first order." action="Start again" onSubmit={() => { setName(""); setLogo(undefined); setTools(["checkout"]); setTeam([]); go(1); }} />
      )}
    </Onboarding>
  );
}
