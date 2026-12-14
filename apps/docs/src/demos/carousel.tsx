"use client";

import { Carousel, EntityIcon } from "@tinyui/react";
import { Sparkline } from "@tinyui/react/charts";
import { SHOPS } from "./sample";

export function Basic() {
  return (
    <Carousel label="Stores to look at" width="min(15rem, 80%)" className="w-full max-w-lg">
      {SHOPS.slice(0, 6).map((s) => (
        <div key={s.name} className="rounded-panel border border-line bg-raised p-4">
          <p className="flex items-center gap-2 type-control text-ink"><EntityIcon name={s.name} color={s.color} />{s.name}</p>
          <p className="mt-4 type-figure text-ink-strong">${s.sales.toLocaleString("en-US")}</p>
          <p className="type-small text-ink-3">Sales in 30 days</p>
          <div className="mt-3"><Sparkline label={`${s.name}, sales per day`} values={s.trend.slice(-24)} /></div>
        </div>
      ))}
    </Carousel>
  );
}
