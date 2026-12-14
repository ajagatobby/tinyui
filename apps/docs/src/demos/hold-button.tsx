"use client";

import { HoldButton, toast } from "@tinyui/react";
import { LogOut, Trash2 } from "lucide-react";

export function Basic() {
  return (
    <>
      <HoldButton icon={Trash2} done="Deleted" onHeld={() => toast("The draft is gone")}>Delete draft</HoldButton>
      <HoldButton icon={LogOut} seconds={1.5} done="Signed out" onHeld={() => toast("Signed out on 3 devices")}>Sign out everywhere</HoldButton>
    </>
  );
}
