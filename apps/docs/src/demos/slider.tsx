"use client";

import { Field, NumberInput, Slider } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [value, setValue] = useState([40]);
  return <Slider label="Discount" value={value} onChange={setValue} format={(v) => `${v}%`} className="max-w-sm" />;
}

export function Range() {
  const [price, setPrice] = useState([50, 220]);
  return (
    <div className="w-full max-w-sm">
      <p className="mb-1 flex justify-between type-control text-ink">Order value<span className="tabular-nums text-ink-3">${price[0]} to ${price[1]}</span></p>
      <Slider label="Order value" value={price} onChange={setPrice} max={300} step={5} format={(v) => `$${v}`} />
    </div>
  );
}

export function Marks() {
  const [limit, setLimit] = useState([250]);
  return <Slider label="Monthly orders" value={limit} onChange={setLimit} max={1000} step={50} className="max-w-sm" marks={[{ value: 0, label: "0" }, { value: 250, label: "250" }, { value: 500, label: "500" }, { value: 750, label: "750" }, { value: 1000, label: "1,000" }]} />;
}

export function WithNumber() {
  const [fee, setFee] = useState(2.5);
  return (
    <div className="w-full max-w-sm">
      <Field label="Platform fee">
        {(p) => (
          <div className="flex items-center gap-4">
            <Slider label="Platform fee" value={[fee]} onChange={([v]) => setFee(v)} max={10} step={0.1} format={(v) => `${v}%`} />
            <NumberInput {...p} value={fee} onChange={setFee} min={0} max={10} step={0.1} after="%" className="w-32! shrink-0" />
          </div>
        )}
      </Field>
    </div>
  );
}
