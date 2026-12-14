"use client";

import { Button, ColorPicker, Popover } from "@tinyui/react";
import { useState } from "react";

const BRAND = [{ name: "Violet", value: "#7c3aed" }, { name: "Blue", value: "#1668d0" }, { name: "Teal", value: "#1f6f6a" }, { name: "Green", value: "#3f8f3a" }, { name: "Amber", value: "#b7791f" }, { name: "Rose", value: "#be2a5b" }];

export function Basic() {
  const [colour, setColour] = useState("#7c3aed");
  return <ColorPicker label="Brand colour" value={colour} onChange={setColour} presets={BRAND} />;
}

export function InPopover() {
  const [colour, setColour] = useState("#1f6f6a");
  return (
    <Popover label="Label colour" width="w-64" trigger={<Button><span className="size-3.5 rounded-[4px]" style={{ background: colour }} />Label colour</Button>}>
      <ColorPicker label="Label colour" value={colour} onChange={setColour} presets={BRAND} />
    </Popover>
  );
}
