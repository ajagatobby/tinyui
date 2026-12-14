import { ScrollArea, TopBar } from "@tinyui/react";
import { Palette } from "lucide-react";
import type { Metadata } from "next";
import { MakeItYours } from "@/components/foundations/make-it-yours";
import { Overview } from "@/components/foundations/overview";
import { ThemeSwitch } from "@/components/foundations/theme-switch";

export const metadata: Metadata = { title: "Foundations", description: "The colours, type, spacing, corners, shadows, motion, icons, focus and layers behind every component." };

export default function Page() {
  return (
    <>
      <TopBar icon={Palette} title="Foundations"><ThemeSwitch /></TopBar>
      <ScrollArea className="flex-1">
        <p className="max-w-2xl px-4 py-8 text-[15px] leading-6 text-ink md:px-8">What every component is made of. Use the same parts for your own, and they look like they belong. Values are read from the styles of this page, so they are always the real ones.</p>
        <div className="border-t border-line"><Overview /></div>
        <MakeItYours />
      </ScrollArea>
    </>
  );
}
