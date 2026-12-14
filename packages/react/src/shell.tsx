import { ChevronsUpDown, type LucideIcon } from "lucide-react";
import { Children, type ComponentPropsWithoutRef, type ElementType, type ReactNode } from "react";
import { SidebarToggle } from "./app-shell.tsx";
import { cn } from "./cn.ts";
import { hueText, type Hue } from "./data.tsx";
import { Fold } from "./fold.tsx";
import { Tooltip } from "./overlays.tsx";
import { ScrollArea } from "./scroll-area.tsx";

/** 40px bar at the top of the page panel: title or breadcrumb on the left, actions on the right. `hue` is the colour
 * of the area the page belongs to. */
export function TopBar({ icon: Icon, hue, title, parent, badge, children }: { icon?: LucideIcon; hue?: Hue; title: string; parent?: ReactNode; badge?: ReactNode; children?: ReactNode }) {
  return (
    <header className="flex h-10 shrink-0 items-center gap-2 border-b border-line px-3">
      <SidebarToggle place="topbar" />
      {Icon && <Icon aria-hidden className="size-4 shrink-0 text-ink-3 max-md:hidden" strokeWidth={1.75} style={hueText(hue)} />}
      {parent && (
        <span className="shrink-0 type-control text-ink-3 max-sm:hidden [&_a]:rounded-chip [&_a]:transition-colors [&_a:hover]:text-ink">
          {parent} <span aria-hidden className="ml-1 text-ink-4">/</span>
        </span>
      )}
      <h1 className="truncate type-control text-ink">{title}</h1>
      {badge}
      <div className="ml-auto flex items-center gap-1.5">{children}</div>
    </header>
  );
}

/* ---------- Sidebar ---------- */
/** `label` names it for screen readers. Only needed when a page has two. */
export function Sidebar({ label = "Main", header, footer, children }: { label?: string; header: ReactNode; footer?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <div className="grid gap-3 px-2 pt-2 pb-3">{header}</div>
      <ScrollArea as="nav" aria-label={label} className="flex-1" view="px-2 pb-4">{children}</ScrollArea>
      {footer && <div className="px-2 py-2">{footer}</div>}
    </div>
  );
}

type BrandProps<E extends ElementType> = { as?: E; logo: ReactNode; name: string; onClick?: () => void } & Omit<ComponentPropsWithoutRef<E>, "as" | "children" | "onClick">;

/** Product name row. With `href` the logo and the name are one link, and `as` takes the app's own link component. Give it
 * `onClick` only when there is something to switch. */
export function SidebarBrand<E extends ElementType = "a">({ as, logo, name, onClick, ...rest }: BrandProps<E>) {
  const As: ElementType = as ?? "a";
  const row = "focus-ring flex h-7 min-w-0 items-center gap-1.5 rounded-control px-2 hover:bg-selected";
  const inner = (
    <>
      {logo}
      <span className="truncate type-control text-ink">{name}</span>
      {onClick && <ChevronsUpDown aria-hidden className="size-3 text-ink-3" strokeWidth={1.75} />}
    </>
  );
  return (
    <div className="flex h-8 items-center justify-between">
      {onClick ? (
        <button type="button" onClick={onClick} className={row}>{inner}</button>
      ) : "href" in rest ? (
        <As className={row} {...rest}>{inner}</As>
      ) : (
        <span className="flex min-w-0 items-center gap-1.5 px-2">{inner}</span>
      )}
      <SidebarToggle place="sidebar" />
    </div>
  );
}

/** The name of the area you are in, when a `Rail` shows the areas. `children` are its buttons. */
export function SidebarTitle({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex h-8 items-center gap-1 pl-2">
      <span className="mr-auto truncate type-title text-ink">{title}</span>
      {children}
      <SidebarToggle place="sidebar" />
    </div>
  );
}

/** `collapsible` lets people fold away a group they rarely use. */
export function SidebarGroup({ label, collapsible, defaultOpen, children }: { label?: string; collapsible?: boolean; defaultOpen?: boolean; children: ReactNode }) {
  if (collapsible && label) return <div className="not-first:mt-4"><Fold quiet row={<span className="truncate">{label}</span>} defaultOpen={defaultOpen}>{children}</Fold></div>;
  return (
    <div className="grid gap-px not-first:mt-4">
      {label && <h2 className="flex h-7 items-center px-2 type-small text-ink-3">{label}</h2>}
      {children}
    </div>
  );
}

type ItemProps<E extends ElementType> = { as?: E; icon?: LucideIcon; hue?: Hue; label: string; selected?: boolean; unread?: boolean; trailing?: ReactNode } & Omit<ComponentPropsWithoutRef<E>, "as" | "children">;

/** 28px row. `hue` colours the icon of the open page only. `as` takes the app's own link component, so this package does not depend on a router. */
export function SidebarItem<E extends ElementType = "a">({ as, icon: Icon, hue, label, selected, unread, trailing, ...rest }: ItemProps<E>) {
  const As: ElementType = as ?? "a";
  return (
    <As
      aria-current={selected ? "page" : undefined}
      className={cn("focus-ring flex h-7 w-full items-center gap-1.5 rounded-control px-2 text-left type-control", selected ? "bg-selected text-ink" : unread ? "text-ink hover:bg-hover" : "text-ink-3 hover:bg-hover hover:text-ink")}
      {...rest}
    >
      {Icon && <Icon aria-hidden className="size-4 shrink-0" strokeWidth={1.75} style={selected ? hueText(hue) : undefined} />}
      <span className="truncate">{label}</span>
      {(unread || trailing) && (
        <span className="ml-auto flex shrink-0 items-center gap-1.5 pl-2 type-small tabular-nums text-ink-3">
          {trailing}
          {unread && <span role="img" aria-label="Unread" className="size-1.5 rounded-full bg-accent" />}
        </span>
      )}
    </As>
  );
}

/** A row with rows of its own. The line runs down from its icon, and darkens on the way to the page you are on.
 * One level deep: if you need a second one, the first should be a page. */
export function SidebarTree({ icon: Icon, label, trailing, defaultOpen, children }: { icon?: LucideIcon; label: string; trailing?: ReactNode; defaultOpen?: boolean; children: ReactNode }) {
  return (
    <Fold defaultOpen={defaultOpen} trailing={trailing} row={<>{Icon && <Icon aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />}<span className="truncate">{label}</span></>}>
      <ul className="grid gap-px">
        {Children.toArray(children).map((child, i) => (
          <li
            key={i}
            className={cn(
              "relative pl-6",
              // The elbow into this row.
              "before:absolute before:-top-px before:left-[calc(var(--spacing)*4-0.5px)] before:h-[calc(50%+1px)] before:w-2 before:rounded-bl-chip before:border-b before:border-l before:border-line-strong has-[[aria-current=page]]:before:z-1 has-[[aria-current=page]]:before:border-ink-4",
              // The trunk past it, down to the next one.
              "not-last:after:absolute not-last:after:-top-px not-last:after:bottom-0 not-last:after:left-[calc(var(--spacing)*4-0.5px)] not-last:after:border-l not-last:after:border-line-strong [&:has(~li_[aria-current=page])]:after:border-ink-4",
            )}
          >
            {child}
          </li>
        ))}
      </ul>
    </Fold>
  );
}

/* ---------- Rail ---------- 48px of icons left of the sidebar, for switching between whole areas of a product.
 * Nothing moves in it: people use it all day. */
export function Rail({ label = "Areas", logo, footer, children }: { label?: string; logo?: ReactNode; footer?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex h-full w-12 flex-col items-center gap-1 py-2">
      {logo && <div className="grid size-8 place-items-center">{logo}</div>}
      <ScrollArea as="nav" aria-label={label} className="flex-1" view="flex flex-col items-center gap-1 px-2 py-2 *:shrink-0">{children}</ScrollArea>
      {footer && <div className="flex flex-col items-center gap-1">{footer}</div>}
    </div>
  );
}

export function RailDivider() {
  return <span aria-hidden className="my-1.5 h-px w-4 shrink-0 bg-line-strong" />;
}

type RailItemProps<E extends ElementType> = { as?: E; icon: LucideIcon; hue?: Hue; label: string; selected?: boolean; unread?: boolean; shortcut?: string; note?: string } & Omit<ComponentPropsWithoutRef<E>, "as" | "children">;

/** The name shows in a tooltip. `note` says what the dot is about: "3 to check". `as` works like it does on `SidebarItem`. */
export function RailItem<E extends ElementType = "a">({ as, icon: Icon, hue, label, selected, unread, note, shortcut, ...rest }: RailItemProps<E>) {
  const As: ElementType = as ?? "a";
  return (
    <Tooltip text={label} body={note} shortcut={shortcut} side="right">
      <As aria-label={note || unread ? `${label}, ${note ?? "unread"}` : label} aria-current={selected ? "page" : undefined} className={cn("focus-ring relative grid size-8 shrink-0 place-items-center rounded-control", selected ? "bg-selected text-ink" : "text-ink-3 hover:bg-hover hover:text-ink")} {...rest}>
        <Icon aria-hidden className="size-4.5" strokeWidth={1.75} style={selected ? hueText(hue) : undefined} />
        {unread && <span aria-hidden className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-accent ring-2 ring-canvas" />}
      </As>
    </Tooltip>
  );
}
