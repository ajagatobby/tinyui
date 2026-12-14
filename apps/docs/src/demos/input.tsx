"use client";

import { CopyField, Field, Fields, Input, PasswordInput, SearchInput, Textarea } from "@tinyui/react";
import { Globe, Mail } from "lucide-react";

export function Basic() {
  return (
    <Fields className="w-full max-w-sm">
      <Field label="Store name" hint="Customers see this on their invoices.">{(p) => <Input {...p} defaultValue="Northlane" />}</Field>
      <Field label="Website" optional>{(p) => <Input {...p} placeholder="northlane.com" />}</Field>
    </Fields>
  );
}

export function Adornments() {
  return (
    <Fields className="w-full max-w-sm">
      <Field label="Support email">{(p) => <Input {...p} type="email" before={<Mail aria-hidden strokeWidth={1.75} />} placeholder="help@store.com" />}</Field>
      <Field label="Checkout address">{(p) => <Input {...p} before={<Globe aria-hidden strokeWidth={1.75} />} after=".shop.example" defaultValue="northlane" />}</Field>
      <Field label="Order minimum">{(p) => <Input {...p} inputMode="decimal" before="$" after="USD" defaultValue="25.00" />}</Field>
    </Fields>
  );
}

export function States() {
  return (
    <Fields className="w-full max-w-sm">
      <Field label="Support email" error="Enter a full email address, like help@store.com.">{(p) => <Input {...p} defaultValue="help@northlane" />}</Field>
      <Field label="Plan" hint="Change it under Billing.">{(p) => <Input {...p} disabled defaultValue="Scale" />}</Field>
    </Fields>
  );
}

export function Password() {
  return (
    <div className="w-full max-w-sm">
      <Field label="New password" hint="At least 12 characters.">{(p) => <PasswordInput {...p} autoComplete="new-password" defaultValue="sample-text" />}</Field>
    </div>
  );
}

export function Search() {
  return <SearchInput label="Search stores" />;
}

export function CopyValue() {
  return <CopyField label="Store ID" value="org_8f31c2d94be7" className="max-w-sm" />;
}

export function LongText() {
  return (
    <div className="w-full max-w-sm">
      <Field label="Note">{(p) => <Textarea {...p} placeholder="Only admins can see this" />}</Field>
    </div>
  );
}
