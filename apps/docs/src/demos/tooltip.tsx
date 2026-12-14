"use client";

import { Button, IconButton, InfoTip, Tooltip } from "@tinyui/react";
import { Link, RefreshCw } from "lucide-react";

export function Basic() {
  return (
    <>
      <Tooltip text="Refresh" shortcut="R"><IconButton icon={RefreshCw} label="Refresh" variant="outline" /></Tooltip>
      <Tooltip text="Copy link"><IconButton icon={Link} label="Copy link" variant="outline" /></Tooltip>
    </>
  );
}

export function WithBody() {
  return (
    <span className="flex items-center gap-1.5 type-control text-ink">
      Health score
      <InfoTip title="How we work it out" body="Sales trend, failed payments and disputes over the last 30 days." />
    </span>
  );
}

export function Sides() {
  return (["top", "right", "bottom", "left"] as const).map((side) => <Tooltip key={side} side={side} text={`On the ${side}`}><Button>{side[0].toUpperCase() + side.slice(1)}</Button></Tooltip>);
}
