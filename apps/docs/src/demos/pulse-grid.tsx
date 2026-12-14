"use client";

import { IconButton, RollingNumber } from "@tinyui/react";
import { ChartPanel, PulseGrid } from "@tinyui/react/charts";
import { Pause, Play } from "lucide-react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const START = 12480;

export function Basic() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box);
  const [orders, setOrders] = useState(0);
  const [on, setOn] = useState(true);
  // In a product, this is your stream of events.
  useEffect(() => {
    if (!on || !seen) return;
    const t = setTimeout(() => setOrders((n) => n + 1), 350 + ((orders * 389) % 900));
    return () => clearTimeout(t);
  }, [on, seen, orders]);

  return (
    <div ref={box} className="grid">
      <ChartPanel title="Orders right now" actions={<IconButton icon={on ? Pause : Play} label={on ? "Pause" : "Play"} onClick={() => setOn(!on)} className="-mr-1" />}>
        <p className="-mt-2 mb-4"><RollingNumber value={(START + orders).toLocaleString("en-US")} className="type-figure text-ink-strong" /><span className="ml-2 type-control text-ink-3">this year</span></p>
        <PulseGrid beat={orders} label="A ripple for every new order" height={234} />
      </ChartPanel>
    </div>
  );
}
