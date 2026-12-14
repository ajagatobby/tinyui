"use client";

import { Button, EntityIcon, RollingNumber } from "@tinyui/react";
import { ChartPanel, RaceBars } from "@tinyui/react/charts";
import { Pause, Play } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SHOPS } from "@/demos/sample";

// What each store had sold by the end of each month, in thousands.
const YEAR: [string, number[]][] = [
  ["Petrichor", [8, 17, 30, 46, 61, 80, 104, 127, 149, 171, 189, 204]],
  ["Northlane", [21, 39, 55, 70, 84, 97, 109, 122, 138, 155, 171, 184]],
  ["Studio Orrin", [14, 33, 58, 77, 88, 93, 96, 99, 104, 118, 127, 133]],
  ["Halden", [25, 41, 49, 54, 60, 71, 83, 92, 99, 103, 106, 109]],
  ["Loomwell", [5, 9, 16, 28, 45, 66, 79, 85, 88, 92, 101, 116]],
  ["Solvei", [12, 20, 27, 33, 38, 44, 52, 63, 72, 78, 84, 90]],
];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const LAST = MONTHS.length - 1;

export function Basic() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const [month, setMonth] = useState(0);
  const [choice, setChoice] = useState<boolean>();
  // It runs once when you get to it, and again when you ask.
  const playing = (choice ?? (seen && !still)) && month < LAST;
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setMonth((m) => Math.min(LAST, m + 1)), 1000);
    return () => clearInterval(t);
  }, [playing]);

  return (
    <div ref={box} className="grid">
      <ChartPanel
        title="Sales so far"
        actions={<Button size="sm" icon={playing ? Pause : Play} onClick={() => { if (month === LAST) setMonth(0); setChoice(!playing); }}>{playing ? "Pause" : month === LAST ? "Again" : "Play"}</Button>}
        table={{ head: ["Store", "Sales"], rows: YEAR.map(([name, v]) => [name, `$${v[month]}K`]) }}
      >
        <p className="-mt-2 mb-4"><RollingNumber value={`$${YEAR.reduce((sum, [, v]) => sum + v[month], 0)}K`} className="type-figure text-ink-strong" /><span className="ml-2 type-control text-ink-3">by the end of {MONTHS[month]}</span></p>
        <RaceBars label={`Stores by sales, ${MONTHS[month]}`} style={{ style: "currency", currency: "USD" }} data={YEAR.map(([name, v]) => ({ name, value: v[month] * 1000, icon: <EntityIcon name={name} color={SHOPS.find((s) => s.name === name)!.color} /> }))} />
      </ChartPanel>
    </div>
  );
}
