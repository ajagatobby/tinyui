"use client";

import { PanelLeft } from "lucide-react";
import { createContext, use, useEffect, useState, type ReactNode } from "react";
import { IconButton } from "./button.tsx";
import { cn } from "./cn.ts";

/* ---------- App shell ----------
 * A 240px sidebar on the canvas and one raised panel for the page. Below 768px the sidebar is a drawer.
 * `rail` adds a column of icons before the sidebar. It stays when the sidebar is hidden. */
const Shell = createContext<{ open: boolean; toggle: () => void }>({ open: true, toggle: () => {} });

export function AppShell({ rail, sidebar, children }: { rail?: ReactNode; sidebar: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(true); // desktop: shown until hidden
  const [drawer, setDrawer] = useState(false); // phone: hidden until opened
  const toggle = () => (window.matchMedia("(min-width: 768px)").matches ? setOpen((v) => !v) : setDrawer((v) => !v));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawer(false);
      if (e.key === "\\" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Shell value={{ open, toggle }}>
      <div className="relative flex h-dvh overflow-hidden bg-canvas">
        {drawer && <button type="button" aria-label="Close menu" onClick={() => setDrawer(false)} className="fixed inset-0 z-drawer animate-fade bg-scrim md:hidden" />}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-drawer flex shrink-0 bg-canvas transition-[translate,visibility] duration-200 ease-ui max-md:shadow-pop md:static md:visible md:translate-x-0",
            drawer ? "translate-x-0" : "invisible -translate-x-full",
          )}
        >
          {/* Above the sidebar, which slides away under it. */}
          {rail && <div className="relative z-1 bg-canvas">{rail}</div>}
          <div
            // A tapped page closes the drawer. An area in the rail does not: its pages come next.
            onClick={(e) => (e.target as HTMLElement).closest("a") && setDrawer(false)}
            className={cn("w-60 transition-[margin,visibility] duration-200 ease-ui", !open && "md:invisible md:-ml-60", !!rail && "border-l border-line")}
          >
            {sidebar}
          </div>
        </aside>
        <div className={cn("flex min-w-0 flex-1 py-2 pr-2 max-md:p-0", !open && !rail && "pl-2")}>
          {/* `relative` on what scrolls: text only for screen readers is placed absolutely, and would otherwise
              make the whole document taller than the window. */}
          <main className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-raised *:relative md:rounded-panel md:border md:border-line">{children}</main>
        </div>
      </div>
    </Shell>
  );
}

/** In the sidebar it hides it; in the top bar it only shows while the sidebar is away. */
export function SidebarToggle({ place }: { place: "sidebar" | "topbar" }) {
  const { open, toggle } = use(Shell);
  return <IconButton icon={PanelLeft} label={place === "sidebar" ? "Hide sidebar" : "Show sidebar"} title={"⌘\\"} onClick={toggle} className={cn(place === "topbar" && "-ml-1", place === "topbar" && open && "md:hidden")} />;
}
