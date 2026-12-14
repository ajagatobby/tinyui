"use client";

import { Sparkline } from "@tinyui/react/charts";

export function Basic() {
  const up = [20, 24, 22, 28, 27, 33, 31, 36, 40, 38, 45, 49];
  return (
    <div className="grid w-full max-w-md grid-cols-3 gap-8">
      <Sparkline label="Going up" values={up} />
      <Sparkline label="Going down" values={[...up].reverse()} tone="bad" />
      <Sparkline label="No judgement" values={[30, 34, 29, 36, 31, 35, 30, 37, 32, 34, 31, 35]} tone="neutral" />
    </div>
  );
}
