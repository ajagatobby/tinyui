"use client";

import { Badge, Button, CheckCards, DENSITIES, Density, Field, Fields, Input, Menu, SegmentedTabs, Select, Switch, type DensityValue } from "@tinyui/react";
import { CreditCard, MoreHorizontal, Pencil, Store } from "lucide-react";
import { useState } from "react";

/** The same parts, three times. Only `value` is different. */
export function Sizes() {
  const [value, setValue] = useState<DensityValue>("roomy");
  const [plan, setPlan] = useState("plus");
  const [uses, setUses] = useState(["checkout"]);
  return (
    <div className="grid w-full justify-items-center gap-8">
      <SegmentedTabs label="Density" options={DENSITIES} value={value} onChange={setValue} />
      <Density value={value} className="w-full max-w-100">
        <Fields>
          <Field label="Store name" hint="Shoppers see this.">{(field) => <Input {...field} defaultValue="Northlane" />}</Field>
          <Field label="Plan">{(field) => <Select {...field} label="Plan" size="lg" value={plan} onChange={setPlan} options={[{ value: "pro", label: "Pro" }, { value: "plus", label: "Plus" }]} />}</Field>
          <CheckCards label="What you need" value={uses} onChange={setUses} options={[{ value: "checkout", label: "Checkout", body: "Sell with your own", icon: CreditCard }, { value: "brands", label: "Brands", body: "Follow other stores", icon: Store }]} />
          <div className="flex items-center gap-2">
            <Button size="lg" variant="primary">Save</Button>
            <Menu align="start" trigger={<Button size="lg" icon={MoreHorizontal}>More</Button>} items={[{ label: "Rename", icon: Pencil }]} />
            <span className="ml-auto flex items-center gap-3"><Badge tone="good">Live</Badge><Switch aria-label="Live" defaultChecked /></span>
          </div>
        </Fields>
      </Density>
    </div>
  );
}
