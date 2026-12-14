"use client";

import { AppShell, Badge, DENSITIES, IconButton, Kbd, Menu, setDensity, Sidebar, SidebarBrand, SidebarGroup, SidebarItem, SidebarTree } from "@tinyui/react";
import { Monitor, Moon, Palette, Search, Sun, SunMoon } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { SUBJECTS } from "@/components/foundations/tokens";
import { EXAMPLES, PAGES, SiteSearch, type NavDoc } from "@/components/site-search";

/** The only examples that are shown inside the docs. The others bring their own sidebar, or have none. */
const IN_SHELL = ["/examples/overview", "/examples/stores"];

export function DesignShell({ nav, children }: { nav: NavDoc[]; children: ReactNode }) {
  const path = usePathname();
  const { setTheme } = useTheme();
  // The list is long: bring the page you are on into view.
  // (In braces: scrollIntoView returns a promise in new Chrome, and React would call it as a cleanup.)
  // Not on the first page: a nav there can be part of an example further down, and the page would jump to it.
  useEffect(() => {
    if (path === "/") return;
    document.querySelector("nav [aria-current=page]")?.scrollIntoView({ block: "nearest" });
  }, [path]);
  const groups = [...new Set(nav.map((d) => d.group))];

  // The first page has its own top bar, and the share image is photographed on its own.
  if (path === "/" || path.startsWith("/og") || (path.startsWith("/examples/") && !IN_SHELL.includes(path))) return children;
  return (
    <AppShell
      sidebar={
        <Sidebar
          header={
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <SidebarBrand logo={<Link href="/" className="focus-ring rounded-chip"><img src="/icon.svg" alt="tinyui home" className="size-5 rounded-chip" /></Link>} name="tinyui" />
              <SiteSearch
                nav={nav}
                trigger={
                  <button type="button" className="focus-ring flex h-7 items-center gap-1.5 rounded-control bg-selected px-2 type-control text-ink-3 transition-colors hover:text-ink">
                    <Search aria-hidden className="size-3.5" strokeWidth={1.75} />
                    Search
                    <span className="ml-auto"><Kbd>⌘K</Kbd></span>
                  </button>
                }
              />
            </>
          }
          footer={
            <Menu
              align="start"
              trigger={<IconButton icon={SunMoon} label="Theme and density" />}
              items={[
                { label: "Light", icon: Sun, onSelect: () => setTheme("light") },
                { label: "Dark", icon: Moon, onSelect: () => setTheme("dark") },
                { label: "Match system", icon: Monitor, onSelect: () => setTheme("system") },
                "divider",
                ...DENSITIES.map((d) => ({ label: d.label, onSelect: () => setDensity(d.value) })),
              ]}
            />
          }
        >
          <SidebarGroup>
            {PAGES.filter((p) => p.href !== "/foundations").map((p) => <SidebarItem key={p.href} as={Link} href={p.href} icon={p.icon} label={p.label} selected={path === p.href} />)}
            {/* Keyed, so it opens when you get there from somewhere else. */}
            <SidebarTree key={String(path.startsWith("/foundations"))} icon={Palette} label="Foundations" defaultOpen={path.startsWith("/foundations")}>
              <SidebarItem as={Link} href="/foundations" label="Overview" selected={path === "/foundations"} />
              {SUBJECTS.map((s) => <SidebarItem key={s.slug} as={Link} href={`/foundations/${s.slug}`} label={s.name} selected={path === `/foundations/${s.slug}`} />)}
            </SidebarTree>
          </SidebarGroup>
          <SidebarGroup label="Examples">
            {EXAMPLES.map((p) => <SidebarItem key={p.href} as={Link} href={p.href} icon={p.icon} label={p.label} selected={path === p.href} />)}
          </SidebarGroup>
          {groups.map((g) => (
            <SidebarGroup key={g} label={g}>
              {nav.filter((d) => d.group === g).map((d) => <SidebarItem key={d.slug} as={Link} href={`/${d.slug}`} label={d.name} trailing={d.isNew && <Badge tone="fair">New</Badge>} selected={path === `/${d.slug}`} />)}
            </SidebarGroup>
          ))}
        </Sidebar>
      }
    >
      {children}
    </AppShell>
  );
}
