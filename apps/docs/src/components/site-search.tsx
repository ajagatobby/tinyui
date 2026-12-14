"use client";

import { CommandMenu, DENSITIES, setDensity } from "tinyui-react";
import { AppWindow, BookOpen, LayoutDashboard, LayoutGrid, LogIn, MessageCircle, Monitor, Moon, Palette, PanelsTopLeft, Rocket, SlidersHorizontal, Sun, Table2, Tag } from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { SUBJECTS } from "@/components/foundations/tokens";

export type NavDoc = { slug: string; name: string; group: string; summary: string; isNew?: boolean };

export const PAGES = [
  { href: "/components", label: "All components", icon: LayoutGrid },
  { href: "/blocks", label: "All blocks", icon: PanelsTopLeft },
  { href: "/get-started", label: "Get started", icon: BookOpen },
  { href: "/foundations", label: "Foundations", icon: Palette },
];
export const EXAMPLES = [
  { href: "/examples/chat", label: "Chat", icon: MessageCircle },
  { href: "/examples/sign-in", label: "Sign-in", icon: LogIn },
  { href: "/examples/settings", label: "Settings", icon: SlidersHorizontal },
  { href: "/examples/pricing", label: "Pricing", icon: Tag },
  { href: "/examples/workspace", label: "Workspace", icon: PanelsTopLeft },
  { href: "/examples/stores", label: "List page", icon: Table2 },
  { href: "/examples/onboarding", label: "Onboarding", icon: Rocket },
  { href: "/examples/overview", label: "Dashboard", icon: LayoutDashboard },
];

/** ⌘K for the whole site: every page and component, the theme and the density. */
export function SiteSearch({ nav, trigger }: { nav: NavDoc[]; trigger: ReactNode }) {
  const router = useRouter();
  const { setTheme } = useTheme();
  const groups = [...new Set(nav.map((d) => d.group))];
  return (
    <CommandMenu
      placeholder="Find a component"
      trigger={trigger}
      groups={[
        { label: "Pages", items: [...PAGES, ...EXAMPLES].map((p) => ({ label: p.label, icon: p.icon, onSelect: () => router.push(p.href) })) },
        { label: "Foundations", items: SUBJECTS.map((s) => ({ label: s.name, icon: s.icon, keywords: ["foundations", s.summary], onSelect: () => router.push(`/foundations/${s.slug}`) })) },
        ...groups.map((g) => ({ label: g, items: nav.filter((d) => d.group === g).map((d) => ({ label: d.name, keywords: [d.summary], onSelect: () => router.push(`/${d.slug}`) })) })),
        {
          label: "Theme",
          items: [
            { label: "Light", icon: Sun, onSelect: () => setTheme("light") },
            { label: "Dark", icon: Moon, onSelect: () => setTheme("dark") },
            { label: "Match system", icon: Monitor, onSelect: () => setTheme("system") },
          ],
        },
        { label: "Density", items: DENSITIES.map((d) => ({ label: d.label, icon: AppWindow, onSelect: () => setDensity(d.value) })) },
      ]}
    />
  );
}
