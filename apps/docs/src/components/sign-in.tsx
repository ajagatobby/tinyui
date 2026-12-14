"use client";

import { Button, CodeInput, Field, Input, MailArrival, Onboarding, OnboardingStep, PasswordInput, Reveal, Scene, SceneCard, SceneSteps } from "tinyui-react";
import { KeyRound, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const CODE = "418206"; // your server makes this one, and never sends it to the browser
/** Where your own check goes. Here it only takes as long as one. */
const check = <T,>(answer: T) => new Promise<T>((done) => setTimeout(() => done(answer), 900));

/** Signing in with a code from an email, or with a password. Nothing is sent. */
export function SignIn() {
  const [step, setStep] = useState<"email" | "code" | "in">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [withPassword, setWithPassword] = useState(false);
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<{ on: "email" | "password" | "code"; text: string }>();
  const on = (field: string) => (error?.on === field ? error.text : undefined);

  const start = async () => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError({ on: "email", text: "Enter your full email address, like ana@fernway.example" });
    if (withPassword && password.length < 8) return setError({ on: "password", text: "A password has 8 characters or more" });
    setError(undefined);
    setBusy(true);
    await check(true);
    setBusy(false);
    setStep(withPassword ? "in" : "code");
  };
  const finish = async (typed: string) => {
    setBusy(true);
    const right = await check(typed === CODE);
    setBusy(false);
    if (right) return setStep("in");
    setCode("");
    setError({ on: "code", text: "That is not the code we sent. Check the newest email." });
  };
  const leave = () => {
    setStep("email");
    setCode("");
    setPassword("");
    setError(undefined);
  };

  return (
    <Onboarding
      className="min-h-dvh"
      step={["email", "code", "in"].indexOf(step) + 1}
      total={0} // no step bar: signing in is one thing
      // eslint-disable-next-line @next/next/no-img-element
      logo={<Link href="/components" className="focus-ring rounded-chip"><img src="/icon.svg" alt="Back to all components" className="size-6" /></Link>}
      footer={<><span>By signing in you agree to our terms</span><a href="mailto:help@fernway.example" className="focus-ring rounded-chip text-ink hover:underline">Get help</a></>}
      scene={
        // The picture is yours to change. The card follows what really happens in the form.
        <Scene id="sign-in" art="/art.svg">
          <SceneCard title="Your account">
            <SceneSteps done={{ email: 0, code: 1, in: 3 }[step]} steps={[{ label: "Email address" }, { label: withPassword ? "Password" : "Code from the email" }, { label: "Signed in" }]} />
          </SceneCard>
        </Scene>
      }
    >
      {step === "email" && (
        <>
          <OnboardingStep title="Welcome to Fernway." body={withPassword ? "Sign in with your password." : "We email you a code, so there is no password to remember."} onSubmit={start} loading={busy}>
            <div>
              <Field label="Email" error={on("email")}>
                {(p) => <Input {...p} type="email" autoComplete="email" placeholder="ana@fernway.example" value={email} onChange={(e) => { setEmail(e.target.value); setError(undefined); }} />}
              </Field>
              <Reveal open={withPassword}>
                <div className="pt-6">
                  <Field label="Password" error={on("password")}>
                    {(p) => <PasswordInput {...p} autoComplete="current-password" value={password} onChange={(e) => { setPassword(e.target.value); setError(undefined); }} />}
                  </Field>
                </div>
              </Reveal>
            </div>
          </OnboardingStep>
          <div className="mt-8 border-t border-line pt-4">
            <Button variant="ghost" icon={withPassword ? Mail : KeyRound} onClick={() => { setWithPassword(!withPassword); setError(undefined); }} className="-ml-2.5">{withPassword ? "Email me a code instead" : "Use a password instead"}</Button>
          </div>
        </>
      )}
      {step === "code" && (
        <>
          <OnboardingStep title="Enter the code." body={`We sent it to ${email.trim()}.`} action="Sign in" onSubmit={() => finish(code)} onBack={leave} loading={busy} disabled={code.length < 6}>
            {/* A picture of the email. In your app, leave the code out of the subject here. */}
            <MailArrival count={sent} logo={<span className="grid size-8 place-items-center rounded-control bg-solid text-on-ink"><Mail className="size-4" strokeWidth={1.75} /></span>} subject={`${CODE} is your code`} preview="It works for ten minutes." />
            <Field label="Code" error={on("code")}>
              {(p) => (
                <CodeInput
                  {...p}
                  value={code}
                  onChange={(next) => {
                    if (busy) return;
                    setCode(next);
                    if (next) setError(undefined);
                    if (next.length === 6) finish(next);
                  }}
                />
              )}
            </Field>
          </OnboardingStep>
          <div className="mt-8 border-t border-line pt-4"><Button variant="ghost" icon={Mail} onClick={() => setSent(sent + 1)} className="-ml-2.5">Send a new code</Button></div>
        </>
      )}
      {step === "in" && <OnboardingStep title="You are signed in." body={`As ${email.trim()}.`} action="Sign out" onSubmit={leave} />}
    </Onboarding>
  );
}
