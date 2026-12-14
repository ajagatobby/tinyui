"use client";

import { Combobox, EntityIcon } from "@tinyui/react";
import { useState } from "react";
import { SHOPS } from "./sample";

export function Basic() {
  const [country, setCountry] = useState<string>();
  const names = ["Australia", "Belgium", "Canada", "Denmark", "Finland", "France", "Germany", "Ireland", "Italy", "Japan", "Netherlands", "Norway", "Spain", "Sweden", "United Kingdom", "United States"];
  return <Combobox label="Country" className="w-52" value={country} onChange={setCountry} placeholder="Choose a country" options={names.map((n) => ({ value: n, label: n }))} />;
}

export function WithIcons() {
  const [shop, setShop] = useState("Northlane");
  return <Combobox label="Store" className="w-60" value={shop} onChange={setShop} options={SHOPS.map((s) => ({ value: s.name, label: s.name, hint: s.plan, icon: <EntityIcon name={s.name} color={s.color} /> }))} />;
}
