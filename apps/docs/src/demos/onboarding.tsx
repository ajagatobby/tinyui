"use client";

import { AppPreview, CodeInput, Field, Input, LogoPicker, Onboarding, OnboardingStep, RadioGroup } from "@tinyui/react";
import { House, Inbox, Package, Settings, Store, Users } from "lucide-react";
import { useState } from "react";

export function WithPreview() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("Northlane");
  const [logo, setLogo] = useState<string>();
  return (
    <Onboarding
      className="h-140"
      logo={<Store className="size-5 text-ink" strokeWidth={1.75} />}
      step={step}
      total={2}
      preview={<AppPreview name={name} logo={logo} pageIcon={House} groups={[{ items: [{ id: "home", label: "Home", icon: House }, { id: "orders", label: "Orders", icon: Inbox, trailing: "2" }, { id: "products", label: "Products", icon: Package }, { id: "customers", label: "Customers", icon: Users }, { id: "settings", label: "Settings", icon: Settings }] }]} />}
    >
      {step === 1 ? (
        <OnboardingStep heading="h2" title="Name your store." body="This is how your team and your customers will see it." onSubmit={() => setStep(2)} disabled={!name.trim()}>
          <LogoPicker label="Store logo" src={logo} name={name} onFile={(f) => setLogo(URL.createObjectURL(f))} />
          <Field label="Name">{(p) => <Input {...p} value={name} onChange={(e) => setName(e.target.value)} />}</Field>
        </OnboardingStep>
      ) : (
        <OnboardingStep heading="h2" title="Where do you sell?" body="We set your currency and taxes from this." action="Start again" onSubmit={() => setStep(1)} onBack={() => setStep(1)}>
          <Field label="Country">{(p) => <Input {...p} autoComplete="country-name" placeholder="Netherlands" />}</Field>
        </OnboardingStep>
      )}
    </Onboarding>
  );
}

export function OneChoice() {
  const [way, setWay] = useState("import");
  return (
    <Onboarding className="h-130" logo={<Store className="size-5 text-ink" strokeWidth={1.75} />} step={2} total={3}>
      <OnboardingStep heading="h2" title="Bring your products." body="You can add more later, one by one or all at once." onSubmit={() => {}} onBack={() => {}}>
        <RadioGroup cards label="Products" value={way} onChange={setWay} options={[{ value: "import", label: "Import from another store", body: "Products, pictures and prices" }, { value: "file", label: "Upload a file", body: "A CSV with one product per row" }, { value: "empty", label: "Start empty", body: "Add your first product yourself" }]} />
      </OnboardingStep>
    </Onboarding>
  );
}

export function CheckEmail() {
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <Onboarding className="h-110" logo={<Store className="size-5 text-ink" strokeWidth={1.75} />} step={done ? 2 : 1} total={3}>
      {done ? (
        <OnboardingStep heading="h2" title="Email confirmed." body="Next, give your store a name." action="Start again" onSubmit={() => { setCode(""); setDone(false); }} />
      ) : (
        <OnboardingStep heading="h2" title="Check your email." body="Type the 6 digits we sent to ana@northlane.example." disabled={code.length < 6} onSubmit={() => (code === "123456" ? setDone(true) : setWrong(true))}>
          <Field label="Code" error={wrong ? "That code does not match. Check it and try again" : undefined}>
            {(p) => <div><CodeInput {...p} value={code} onChange={(v) => { setCode(v); setWrong(false); }} /></div>}
          </Field>
        </OnboardingStep>
      )}
    </Onboarding>
  );
}
