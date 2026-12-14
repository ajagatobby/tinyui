"use client";

import { Plans, toast, type Plan } from "@tinyui/react";

const PLANS: Plan[] = [
  { value: "starter", name: "Starter", body: "For a first store.", month: 19, year: 15, features: ["1 store", "Payouts every week", "Email help"] },
  { value: "growth", name: "Growth", body: "For a team that sells every day.", month: 59, year: 48, badge: "Most picked", features: ["5 stores", "Payouts the same day", "Reports by channel", "Help within an hour"] },
  { value: "scale", name: "Scale", body: "For many stores and markets.", month: 149, year: 119, features: ["As many stores as you need", "Your own prices per market", "Sign in with your company account"] },
];

export function Basic() {
  return <div className="w-full"><Plans plans={PLANS} current="starter" saving="Two months free" onPick={(plan, per) => toast(`${plan}, paid per ${per}`)} /></div>;
}
