"use client";

import { Accordion, buttonClass, Plans, RollingNumber, Slider, Table, Td, Th, toast, Tr, type Plan } from "tinyui-react";
import { Check, Minus } from "lucide-react";
import Link from "next/link";
import { Fragment, useState } from "react";

const PLANS: Plan[] = [
  { value: "starter", name: "Starter", body: "For your first trips.", month: 19, year: 15, features: ["Up to 200 bookings a month", "Your own booking page", "Help by email"] },
  { value: "growth", name: "Growth", body: "For a team that plans every day.", month: 59, year: 48, features: ["Up to 2,000 bookings a month", "Ten people", "Partners can book for you", "Help within an hour"] },
  { value: "scale", name: "Scale", body: "For many teams and places.", month: 149, year: 119, features: ["As many bookings as you get", "As many people as you need", "Sign in with your company account"] },
];
// The slider steps through these, because a straight line from 50 to 10,000 is hard to aim at.
const STEPS = [50, 100, 200, 500, 1000, 2000, 5000, 10000];
const fits = (bookings: number) => (bookings <= 200 ? "starter" : bookings <= 2000 ? "growth" : "scale");

const COMPARE: [group: string, rows: [what: string, ...has: (string | boolean)[]][]][] = [
  ["Booking", [["Bookings a month", "200", "2,000", "No limit"], ["Your own web address", false, true, true], ["Deposits and refunds", true, true, true], ["Partners can book", false, true, true]]],
  ["Team", [["People", "2", "10", "No limit"], ["Roles", false, true, true], ["Company sign-in", false, false, true]]],
  ["Help", [["Answer within", "A day", "An hour", "15 minutes"], ["Help with moving", false, true, true]]],
];
const QUESTIONS = [
  { value: "over", title: "What if I get more bookings than my plan has?", content: "Nothing stops. We tell you, and you move up when it happens two months in a row." },
  { value: "change", title: "Can I change my plan later?", content: "At any time. Moving up starts right away and you pay the difference. Moving down starts with your next invoice." },
  { value: "try", title: "Can I try it first?", content: "Yes, every plan is free for 14 days. We ask for a card when you decide to stay." },
  { value: "stop", title: "How do I stop?", content: "In Settings, under Plan. You can download everything you made for 30 days after." },
];

/** A pricing page. The slider finds the plan that fits, the table has the details. */
export function Pricing() {
  const [at, setAt] = useState(3);
  const bookings = STEPS[at];
  const mine = fits(bookings);
  return (
    <div className="min-h-dvh bg-raised">
      <header className="mx-auto flex h-14 max-w-5xl items-center gap-2 px-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Link href="/components" className="focus-ring mr-auto flex items-center gap-2 rounded-chip type-title text-ink-strong"><img src="/icon.svg" alt="Back to all components" className="size-6" />Fernway</Link>
        <Link href="/examples/sign-in" className={buttonClass("outline")}>Sign in</Link>
      </header>
      <main className="mx-auto max-w-5xl px-5 pt-14 pb-24 md:pt-20">
        <div className="mb-12 grid items-end gap-x-16 gap-y-10 md:grid-cols-2">
          <h1 className="max-w-[14ch] font-display text-[clamp(34px,4.4vw,48px)] leading-[1.08] font-medium tracking-[-0.028em] text-ink-strong" style={{ fontVariationSettings: '"opsz" 32' }}>Pay for the bookings you get</h1>
          <div>
            <p className="mb-3 flex items-baseline justify-between gap-4 type-control text-ink">Bookings a month<RollingNumber value={bookings.toLocaleString("en-US")} className="type-figure text-ink-strong" /></p>
            <Slider label="Bookings a month" min={0} max={STEPS.length - 1} value={[at]} onChange={([v]) => setAt(v)} format={(v) => STEPS[v].toLocaleString("en-US")} />
            <p aria-live="polite" className="mt-3 type-text text-ink-2">{PLANS.find((p) => p.value === mine)!.name} fits you.</p>
          </div>
        </div>
        <Plans plans={PLANS.map((p) => (p.value === mine ? { ...p, badge: "Fits you" } : p))} saving="Two months free" onPick={(plan, per) => toast(`This is where your checkout opens: ${PLANS.find((p) => p.value === plan)!.name}, paid per ${per}`)} />

        <h2 className="mt-24 mb-6 type-lead text-ink-strong">What is in each plan</h2>
        <Table label="What is in each plan">
          <thead><tr><Th className="w-2/5"><span className="sr-only">What</span></Th>{PLANS.map((p) => <Th key={p.value} className="w-1/5">{p.name}</Th>)}</tr></thead>
          <tbody>
            {COMPARE.map(([group, rows]) => (
              <Fragment key={group}>
                <tr><th scope="colgroup" colSpan={4} className="border-b border-line bg-canvas px-4 py-2 text-left type-control text-ink-strong">{group}</th></tr>
                {rows.map(([what, ...has]) => (
                  <Tr key={what}>
                    <Td className="text-ink-2!">{what}</Td>
                    {has.map((v, i) => <Td key={i}>{typeof v === "string" ? v : v ? <><Check aria-hidden className="size-4 text-ink" strokeWidth={2} /><span className="sr-only">Yes</span></> : <><Minus aria-hidden className="size-4 text-ink-4" strokeWidth={1.75} /><span className="sr-only">No</span></>}</Td>)}
                  </Tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </Table>

        <div className="mt-24 grid gap-x-16 gap-y-6 md:grid-cols-[1fr_2fr]">
          <h2 className="type-lead text-ink-strong">Questions</h2>
          <Accordion items={QUESTIONS} defaultOpen={["over"]} className="-mt-2" />
        </div>
      </main>
    </div>
  );
}
