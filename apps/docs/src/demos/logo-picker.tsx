"use client";

import { LogoPicker } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [logo, setLogo] = useState<string>();
  return <LogoPicker label="Store logo" name="Northlane" src={logo} onFile={(f) => setLogo(URL.createObjectURL(f))} />;
}
