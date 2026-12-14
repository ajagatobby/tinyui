"use client";

import { StageStrip, type Stage } from "@tinyui/react";
import { useState } from "react";

const STAGES: Stage[] = [
  { value: "reply", title: "Needs a reply", note: "Due 14 Dec", count: 2, of: 8, tone: "bad", people: [{ name: "Ines Moreau" }, { name: "Tom Okafor" }] },
  { value: "proof", title: "Waiting for proof", note: "Due 18 Dec", count: 3, of: 8, tone: "warn", people: [{ name: "Priya Nair" }] },
  { value: "bank", title: "With the bank", note: "Up to 60 days", count: 1, of: 8, tone: "fair", people: [{ name: "Tom Okafor" }] },
  { value: "won", title: "Won", note: "This month", count: 2, of: 8, tone: "good", people: [{ name: "Ines Moreau" }] },
];

export function Filter() {
  const [stage, setStage] = useState<string | null>("reply");
  return <StageStrip label="Disputes by stage" stages={STAGES} value={stage} onChange={setStage} />;
}

export function Basic() {
  return <StageStrip label="Store setup" stages={[{ value: "connect", title: "Connect", note: "2 stores left", count: 10, of: 12 }, { value: "pay", title: "Payments", note: "5 stores left", count: 7, of: 12 }, { value: "live", title: "Live", note: "8 stores left", count: 4, of: 12 }]} />;
}
