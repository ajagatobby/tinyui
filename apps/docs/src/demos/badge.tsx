import { Badge, Status } from "@tinyui/react";

export function Badges() {
  return (
    <>
      <Badge>Starter</Badge>
      <Badge tone="good">4 new</Badge>
      <Badge tone="fair">Trial</Badge>
      <Badge tone="warn">Expiring</Badge>
      <Badge tone="bad">Past due</Badge>
    </>
  );
}

export function Statuses() {
  return (
    <div className="flex flex-wrap gap-4 type-control">
      <Status tone="good">Active</Status>
      <Status tone="fair">Trial</Status>
      <Status tone="warn">Expiring</Status>
      <Status tone="bad">Past due</Status>
      <Status tone="neutral">Paused</Status>
    </div>
  );
}

export function Hues() {
  return (
    <>
      <Badge hue={2}>Pro</Badge>
      <Badge hue={1}>Plus</Badge>
      <Badge hue={3}>Ultra</Badge>
      <Badge hue={4}>Wholesale</Badge>
      <Badge hue={5}>Retail</Badge>
      <Badge hue={6}>Agency</Badge>
    </>
  );
}
