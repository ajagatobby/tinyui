"use client";

import { Button, toast } from "@tinyui/react";

export function Basic() {
  return (
    <>
      <Button onClick={() => toast.success("Changes saved")}>Saved</Button>
      <Button onClick={() => toast.error("Could not reach the storefront", { description: "We will try again in a minute." })}>Failed</Button>
    </>
  );
}

export function Undo() {
  return <Button onClick={() => toast("3 stores archived", { action: { label: "Undo", onClick: () => toast.success("Restored") } })}>Archive</Button>;
}

export function Working() {
  const run = () => toast.promise(new Promise((done) => setTimeout(done, 1800)), { loading: "Exporting 1,204 orders", success: "Export ready", error: "Export failed" });
  return <Button onClick={run}>Export orders</Button>;
}
