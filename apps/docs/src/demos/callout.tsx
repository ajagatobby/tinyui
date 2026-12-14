import { Button, Callout } from "@tinyui/react";

export function Tones() {
  return (
    <div className="grid w-full max-w-lg gap-2">
      <Callout tone="bad" title="Payments are off" action={<Button size="sm">Reconnect</Button>}>Your provider signed us out on 9 December.</Callout>
      <Callout tone="warn" title="Your card expires this month" />
      <Callout tone="fair" title="You are looking at test data" />
      <Callout tone="good" title="The store is live" />
      <Callout title="Only admins can see this page" />
    </div>
  );
}
