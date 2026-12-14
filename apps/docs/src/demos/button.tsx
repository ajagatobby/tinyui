"use client";

import { Button, IconButton, toast } from "@tinyui/react";
import { Download, Plus, RefreshCw, Trash2 } from "lucide-react";
import { useState } from "react";

export function Variants() {
  return (
    <>
      <Button variant="primary" icon={Plus}>Add store</Button>
      <Button icon={Download}>Export</Button>
      <Button variant="soft">Filter</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="danger" icon={Trash2}>Delete</Button>
    </>
  );
}

export function Sizes() {
  return (
    <>
      <Button size="sm">Small, 24</Button>
      <Button>Default, 28</Button>
      <Button size="lg">Large, 32</Button>
      <IconButton icon={RefreshCw} label="Refresh" variant="outline" />
    </>
  );
}

export function Loading() {
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Changes saved");
    }, 1400);
  };
  return (
    <>
      <Button variant="primary" loading={saving} onClick={save}>Save changes</Button>
      <Button disabled>Not available</Button>
    </>
  );
}
