"use client";

import { PanelGrid } from "@tinyui/react";
import { Stat } from "@tinyui/react/charts";
import { Package, RotateCcw, Scale } from "lucide-react";

export function Basic() {
  return (
    <PanelGrid className="sm:grid-cols-2">
      <Stat label="Sales" value="$2.04M" change={12} note="from last week" values={[41, 44, 43, 49, 52, 50, 57, 61, 60, 68]} />
      <Stat label="Failed payments" value="1.8%" change={-0.6} goodWhen="down" note="from last week" values={[30, 29, 31, 27, 26, 27, 24, 22, 23, 20]} />
      <Stat label="Average order" value="$163" change={-2.1} note="from last week" values={[52, 51, 53, 50, 49, 50, 48, 47, 48, 46]} />
      <Stat label="Active stores" value="812" />
    </PanelGrid>
  );
}

export function Counts() {
  return (
    <PanelGrid className="sm:grid-cols-3">
      <Stat label="Orders to ship" value="15" icon={Package} change={3} unit="" note="since yesterday" help="Paid orders that have no tracking number yet." />
      <Stat label="Returns" value="4" icon={RotateCcw} change={-2} unit="" goodWhen="down" note="this week" />
      <Stat label="Disputes" value="2" icon={Scale} change={1} unit="" goodWhen="down" note="this week" help="Chargebacks that still need an answer." />
    </PanelGrid>
  );
}

export function Colours() {
  return (
    <PanelGrid className="sm:grid-cols-2 lg:grid-cols-4">
      <Stat label="Sales" slot={1} value="$2.04M" change={12} values={[41, 44, 43, 49, 52, 50, 57, 61, 60, 68]} />
      <Stat label="Orders" slot={3} value="12,480" change={8} values={[30, 33, 31, 36, 38, 37, 41, 44, 43, 47]} />
      <Stat label="Conversion" slot={5} value="61.2%" change={-1.4} unit=" pts" values={[52, 53, 51, 52, 50, 49, 51, 50, 48, 49]} />
      <Stat label="Orders to check" tone="warn" value="7" note="Not confirmed yet" />
    </PanelGrid>
  );
}
