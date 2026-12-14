"use client";

import { Field, Select } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [plan, setPlan] = useState("growth");
  return <Select label="Plan" value={plan} onChange={setPlan} options={[{ value: "starter", label: "Starter" }, { value: "growth", label: "Growth" }, { value: "scale", label: "Scale" }]} />;
}

export function InForm() {
  const [role, setRole] = useState<string>();
  return (
    <div className="w-full max-w-sm">
      <Field label="Role">
        {(p) => (
          <Select
            {...p}
            size="lg"
            className="w-full"
            label="Role"
            placeholder="Choose a role"
            value={role}
            onChange={setRole}
            options={[
              { value: "owner", label: "Owner", hint: "Everything, including billing" },
              { value: "manager", label: "Manager", hint: "Orders, products and customers" },
              { value: "viewer", label: "Viewer", hint: "Can look, cannot change" },
            ]}
          />
        )}
      </Field>
    </div>
  );
}

export function Groups() {
  const [method, setMethod] = useState("card");
  return (
    <Select
      label="Payment method"
      value={method}
      onChange={setMethod}
      className="w-44"
      options={[
        { label: "Cards", options: [{ value: "card", label: "Any card" }, { value: "amex", label: "American Express" }] },
        { label: "Wallets", options: [{ value: "apple", label: "Apple Pay" }, { value: "google", label: "Google Pay" }, { value: "paypal", label: "PayPal" }] },
      ]}
    />
  );
}
