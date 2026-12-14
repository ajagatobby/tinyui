"use client";

import { SegmentedTabs } from "@tinyui/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useDark } from "./measure";

/** Every value here differs in the dark, so the switch is always at hand. */
export function ThemeSwitch() {
  const { setTheme } = useTheme();
  return <SegmentedTabs iconOnly label="Theme" value={useDark() ? "dark" : "light"} onChange={setTheme} options={[{ value: "light", label: "Light", icon: Sun }, { value: "dark", label: "Dark", icon: Moon }]} />;
}
