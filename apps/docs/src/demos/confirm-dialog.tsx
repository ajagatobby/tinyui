"use client";

import { Button, ConfirmDialog, toast } from "@tinyui/react";

export function Danger() {
  return <ConfirmDialog danger trigger={<Button variant="danger">Delete store</Button>} title="Delete Northlane?" body="Their orders, customers and settings are removed. This cannot be undone." action="Delete store" onConfirm={() => toast("Store deleted")} />;
}

export function Plain() {
  return <ConfirmDialog trigger={<Button>Pause account</Button>} title="Pause Northlane?" body="Their checkout stops taking payments until you resume it." action="Pause account" onConfirm={() => toast("Account paused")} />;
}
