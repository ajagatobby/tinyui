"use client";

import { AlertDialog, ContextMenu as RContextMenu, Dialog as RDialog, DropdownMenu, HoverCard as RHoverCard, Popover as RPopover, Tooltip as RTooltip } from "radix-ui";
import { Command } from "cmdk";
import { Check, ChevronRight, Info, Search, X, type LucideIcon } from "lucide-react";
import { useEffect, useEffectEvent, useState, type ReactNode } from "react";
import { Button, Kbd, Spinner, buttonClass } from "./button.tsx";
import { cn } from "./cn.ts";
import { useDensity } from "./density.tsx";
import { ScrollArea } from "./scroll-area.tsx";

const OVERLAY = "fixed inset-0 z-overlay animate-fade bg-scrim data-[state=closed]:animate-fade-out";
const FLOAT = "z-overlay animate-pop rounded-panel bg-pop shadow-pop outline-none data-[state=closed]:animate-pop-out";
const CENTER = "fixed top-1/2 left-1/2 z-overlay -translate-1/2 animate-pop rounded-dialog bg-pop shadow-pop outline-none data-[state=closed]:animate-pop-out";

/* ---------- Menu ---------- actions on one thing. `items` inside an item opens a second menu; `checked` shows a tick. */
export type MenuItem = { label: string; icon?: LucideIcon; shortcut?: string; danger?: boolean; disabled?: boolean; checked?: boolean; onSelect?: () => void; items?: MenuItem[] } | "divider";

/* A long menu scrolls instead of running off the screen. */
const MENU = "flex max-h-[var(--radix-dropdown-menu-content-available-height,var(--radix-context-menu-content-available-height))] flex-col";
const ROW = "flex h-7 shrink-0 cursor-pointer items-center gap-2 rounded-control px-2 type-control outline-none select-none data-disabled:opacity-45";

function MenuRows({ items, kit: Kit = DropdownMenu }: { items: MenuItem[]; kit?: typeof DropdownMenu }) {
  const density = useDensity();
  return items.map((item, i) => {
    if (item === "divider") return <Kit.Separator key={i} className="-mx-1 my-1 h-px bg-line" />;
    const inner = (
      <>
        {item.icon && <item.icon aria-hidden className={cn("size-4", !item.danger && "text-ink-3")} strokeWidth={1.75} />}
        {item.label}
      </>
    );
    if (item.items)
      return (
        <Kit.Sub key={item.label}>
          <Kit.SubTrigger disabled={item.disabled} className={cn(ROW, "text-ink data-highlighted:bg-selected data-[state=open]:bg-selected")}>
            {inner}
            <ChevronRight aria-hidden className="ml-auto size-3.5 text-ink-3" strokeWidth={1.75} />
          </Kit.SubTrigger>
          <Kit.Portal>
            <Kit.SubContent {...density} sideOffset={6} alignOffset={-4} className={cn(FLOAT, MENU, "min-w-40")}>
              <ScrollArea view="p-1"><MenuRows items={item.items} kit={Kit} /></ScrollArea>
            </Kit.SubContent>
          </Kit.Portal>
        </Kit.Sub>
      );
    if (item.checked !== undefined)
      return (
        <Kit.CheckboxItem key={item.label} checked={item.checked} disabled={item.disabled} onSelect={(e) => { e.preventDefault(); item.onSelect?.(); }} className={cn(ROW, "text-ink data-highlighted:bg-selected")}>
          {inner}
          <Kit.ItemIndicator className="ml-auto pl-4"><Check aria-hidden className="size-3.5" strokeWidth={2} /></Kit.ItemIndicator>
        </Kit.CheckboxItem>
      );
    return (
      <Kit.Item key={item.label} disabled={item.disabled} onSelect={item.onSelect} className={cn(ROW, item.danger ? "text-bad-ink data-highlighted:bg-bad-soft" : "text-ink data-highlighted:bg-selected")}>
        {inner}
        {item.shortcut && <span className="ml-auto pl-4"><Kbd>{item.shortcut}</Kbd></span>}
      </Kit.Item>
    );
  });
}

export function Menu({ trigger, items, align = "end" }: { trigger: ReactNode; items: MenuItem[]; align?: "start" | "end" }) {
  const density = useDensity();
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content {...density} align={align} sideOffset={4} collisionPadding={8} className={cn(FLOAT, MENU, "min-w-44 origin-(--radix-dropdown-menu-content-transform-origin)")}>
          <ScrollArea view="p-1"><MenuRows items={items} /></ScrollArea>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

/** The same menu on a right click, or a long press on a phone. Everything in it has to be somewhere else too: nobody can
 * see that it is there. */
export function ContextMenu({ items, children }: { items: MenuItem[]; children: ReactNode }) {
  const density = useDensity();
  return (
    <RContextMenu.Root>
      <RContextMenu.Trigger asChild>{children}</RContextMenu.Trigger>
      <RContextMenu.Portal>
        <RContextMenu.Content {...density} collisionPadding={8} className={cn(FLOAT, MENU, "min-w-44 origin-(--radix-context-menu-content-transform-origin)")}>
          {/* Both menus are made of the same parts. */}
          <ScrollArea view="p-1"><MenuRows items={items} kit={RContextMenu as unknown as typeof DropdownMenu} /></ScrollArea>
        </RContextMenu.Content>
      </RContextMenu.Portal>
    </RContextMenu.Root>
  );
}

/* ---------- Modal and sheet ----------
 * A modal is for one short job. A sheet is for a record or a longer form you want beside the page.
 * Both: the title and the actions stay put, the middle scrolls. `footer` holds the actions, the main one last. */
type WindowProps = { trigger?: ReactNode; open?: boolean; onOpenChange?: (open: boolean) => void; title: string; body?: string; children?: ReactNode; footer?: ReactNode };

function WindowParts({ title, body, children, footer }: WindowProps) {
  return (
    <>
      <div className="flex items-start justify-between gap-4 px-5 pt-5">
        <div className="min-w-0">
          <RDialog.Title className="pt-1 type-title text-ink-strong">{title}</RDialog.Title>
          {body && <RDialog.Description className="mt-1 type-text text-ink-2">{body}</RDialog.Description>}
        </div>
        <RDialog.Close aria-label="Close" className={buttonClass("ghost", "md", "-mr-1 w-7 px-0!")}>
          <X aria-hidden className="size-4" strokeWidth={1.75} />
        </RDialog.Close>
      </div>
      {/* pb-1 keeps the last field's focus ring inside the scroll area. */}
      {children && <ScrollArea className="mt-5 flex-1" view="px-5 pt-1 pb-1">{children}</ScrollArea>}
      {footer ? <div className="flex flex-wrap items-center justify-end gap-2 px-5 pt-5 pb-5">{footer}</div> : <div className="h-5 shrink-0" />}
    </>
  );
}

/** Start in the first field, or on the window itself. Radix would pick the close button. */
const startFocus = (e: Event) => {
  e.preventDefault();
  const box = e.currentTarget as HTMLElement;
  (box.querySelector<HTMLElement>("input:not([type=hidden]), textarea") ?? box).focus();
};

const WIDTH = { sm: "w-[min(--spacing(96),calc(100vw-2rem))]", md: "w-[min(--spacing(120),calc(100vw-2rem))]", lg: "w-[min(--spacing(176),calc(100vw-2rem))]" };

export function Modal({ trigger, open, onOpenChange, size = "md", ...parts }: WindowProps & { size?: keyof typeof WIDTH }) {
  const density = useDensity();
  return (
    <RDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <RDialog.Trigger asChild>{trigger}</RDialog.Trigger>}
      <RDialog.Portal>
        <RDialog.Overlay className={OVERLAY} />
        <RDialog.Content {...density} onOpenAutoFocus={startFocus} {...(parts.body ? {} : { "aria-describedby": undefined })} className={cn(CENTER, "flex max-h-[min(--spacing(176),calc(100dvh-2rem))] flex-col", WIDTH[size])}>
          <WindowParts {...parts} />
        </RDialog.Content>
      </RDialog.Portal>
    </RDialog.Root>
  );
}

export function Sheet({ trigger, open, onOpenChange, ...parts }: WindowProps) {
  const density = useDensity();
  return (
    <RDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <RDialog.Trigger asChild>{trigger}</RDialog.Trigger>}
      <RDialog.Portal>
        <RDialog.Overlay className={OVERLAY} />
        <RDialog.Content {...density} onOpenAutoFocus={startFocus} {...(parts.body ? {} : { "aria-describedby": undefined })} className="fixed inset-y-2 right-2 z-overlay flex w-[min(--spacing(104),calc(100vw-1rem))] animate-sheet flex-col rounded-dialog bg-pop shadow-pop outline-none data-[state=closed]:animate-sheet-out">
          <WindowParts {...parts} />
        </RDialog.Content>
      </RDialog.Portal>
    </RDialog.Root>
  );
}
/** Wrap a modal's or sheet's button in this (with `asChild`) to close it on click. */
export const ModalClose = RDialog.Close;

/** Asks before something that is hard to undo. Clicking outside does not close it. `action` repeats the verb. */
export function ConfirmDialog({ trigger, open, onOpenChange, title, body, action, danger, onConfirm }: { trigger?: ReactNode; open?: boolean; onOpenChange?: (open: boolean) => void; title: string; body: string; action: string; danger?: boolean; onConfirm: () => void }) {
  const density = useDensity();
  return (
    <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>}
      <AlertDialog.Portal>
        <AlertDialog.Overlay className={OVERLAY} />
        <AlertDialog.Content {...density} className={cn(CENTER, "p-5", WIDTH.sm)}>
          <AlertDialog.Title className="pt-1 type-title text-ink-strong">{title}</AlertDialog.Title>
          <AlertDialog.Description className="mt-1 type-text text-ink-2">{body}</AlertDialog.Description>
          <div className="mt-6 flex justify-end gap-2">
            <AlertDialog.Cancel asChild><Button size="lg" variant="ghost">Cancel</Button></AlertDialog.Cancel>
            <AlertDialog.Action asChild><Button size="lg" variant={danger ? "dangerSolid" : "primary"} onClick={onConfirm}>{action}</Button></AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

/* ---------- Popover ---------- a small form or extra controls next to what opened them */
/** Without a `title`, give it a `label`: screen readers say it when it opens. */
export function Popover({ trigger, title, label = title, align = "start", side = "bottom", width = "w-72", open, onOpenChange, children }: { trigger: ReactNode; title?: string; label?: string; align?: "start" | "center" | "end"; side?: "top" | "right" | "bottom" | "left"; width?: string; open?: boolean; onOpenChange?: (open: boolean) => void; children: ReactNode }) {
  const density = useDensity();
  return (
    <RPopover.Root open={open} onOpenChange={onOpenChange}>
      <RPopover.Trigger asChild>{trigger}</RPopover.Trigger>
      <RPopover.Portal>
        <RPopover.Content {...density} align={align} side={side} sideOffset={6} collisionPadding={8} aria-label={label} className={cn(FLOAT, "flex max-h-(--radix-popover-content-available-height) origin-(--radix-popover-content-transform-origin) flex-col", width)}>
          <ScrollArea view="p-4">
            {title && <p className="mb-5 type-control text-ink-strong">{title}</p>}
            {children}
          </ScrollArea>
        </RPopover.Content>
      </RPopover.Portal>
    </RPopover.Root>
  );
}
export const PopoverClose = RPopover.Close;

/* ---------- Command menu ---------- find a page or run an action from the keyboard. Opens with ⌘K.
 * No animation on purpose: it is opened all day, and any movement would feel like waiting. */
export type CommandGroup = { label: string; items: { id?: string; label: string; icon?: LucideIcon; hint?: string; keywords?: string[]; onSelect: () => void }[] };

/** For results from a server: `onQuery` gets every key, and `found` is what came back for `query`. Found rows are
 * always shown, whatever the server matched them on. */
export function CommandMenu({ groups, found, query, onQuery, loading, placeholder = "Search or run a command", trigger, hotkey = true }: { groups: CommandGroup[]; found?: CommandGroup[]; query?: string; onQuery?: (query: string) => void; loading?: boolean; placeholder?: string; trigger?: ReactNode; hotkey?: boolean }) {
  const density = useDensity();
  const [open, setOpenNow] = useState(false);
  const setOpen = (next: boolean | ((open: boolean) => boolean)) => {
    setOpenNow(next);
    onQuery?.("");
  };
  const toggle = useEffectEvent(() => setOpen((v) => !v));
  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hotkey]);
  return (
    <RDialog.Root open={open} onOpenChange={setOpen}>
      {trigger && <RDialog.Trigger asChild>{trigger}</RDialog.Trigger>}
      <RDialog.Portal>
        <RDialog.Overlay className="fixed inset-0 z-overlay bg-scrim" />
        <RDialog.Content {...density} aria-describedby={undefined} className="fixed top-[min(8rem,12dvh)] left-1/2 z-overlay w-[min(--spacing(144),calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-dialog bg-pop shadow-pop outline-none">
          <RDialog.Title className="sr-only">{placeholder}</RDialog.Title>
          <Command label={placeholder} loop>
            <div className="flex h-11 items-center gap-2.5 border-b border-line px-4">
              <Search aria-hidden className="size-4 shrink-0 text-ink-3" strokeWidth={1.75} />
              <Command.Input value={query} onValueChange={onQuery} placeholder={placeholder} className="h-full min-w-0 flex-1 bg-transparent type-control text-ink outline-none placeholder:text-ink-3" />
              {loading && <Spinner label="Searching" className="text-ink-3" />}
            </div>
            <ScrollArea as={Command.List} className="max-h-80" view="p-1.5">
              <Command.Empty className="py-8 text-center type-text text-ink-3">{loading ? "Searching" : "Nothing matches"}</Command.Empty>
              {[...groups, ...(found ?? [])].map((g) => (
                <Command.Group key={g.label} heading={g.label} className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:type-small [&_[cmdk-group-heading]]:text-ink-3">
                  {g.items.map((i) => (
                    <Command.Item
                      key={i.id ?? i.label}
                      value={`${g.label} ${i.label} ${i.id ?? ""}`}
                      keywords={found?.includes(g) && query ? [query] : i.keywords}
                      onSelect={() => {
                        setOpen(false);
                        i.onSelect();
                      }}
                      className="flex h-8 cursor-pointer items-center gap-2.5 rounded-control px-2.5 type-control text-ink select-none data-[selected=true]:bg-selected"
                    >
                      {i.icon && <i.icon aria-hidden className="size-4 text-ink-3" strokeWidth={1.75} />}
                      <span className="truncate">{i.label}</span>
                      {i.hint && <span className="ml-auto pl-4 type-small whitespace-nowrap text-ink-3">{i.hint}</span>}
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </ScrollArea>
            <div aria-hidden className="flex h-9 items-center gap-4 border-t border-line px-3 type-small text-ink-3 max-sm:hidden">
              <span className="flex items-center gap-1"><Kbd>↑</Kbd><Kbd>↓</Kbd><span className="ml-0.5">Move</span></span>
              <span className="flex items-center gap-1.5"><Kbd>↵</Kbd>Open</span>
              <span className="ml-auto flex items-center gap-1.5"><Kbd>esc</Kbd>Close</span>
            </div>
          </Command>
        </RDialog.Content>
      </RDialog.Portal>
    </RDialog.Root>
  );
}

/* ---------- Tooltip ---------- names an icon or explains a control. `body` adds a sentence; nothing essential goes here. */
export function Tooltip({ text, body, shortcut, side = "top", children }: { text: string; body?: string; shortcut?: string; side?: "top" | "right" | "bottom" | "left"; children: ReactNode }) {
  const density = useDensity();
  return (
    <RTooltip.Root>
        <RTooltip.Trigger asChild>{children}</RTooltip.Trigger>
        <RTooltip.Portal>
          <RTooltip.Content {...density} side={side} sideOffset={6} collisionPadding={8} className={cn("z-overlay origin-(--radix-tooltip-content-transform-origin) rounded-inner bg-solid type-small text-on-ink data-[state=delayed-open]:animate-pop", body ? "max-w-60 px-2.5 py-2" : "flex items-center gap-2 px-2 py-1")}>
            {text}
            {shortcut && <span className="opacity-60">{shortcut}</span>}
            {body && <span className="mt-0.5 block font-normal opacity-75">{body}</span>}
          </RTooltip.Content>
        </RTooltip.Portal>
</RTooltip.Root>
  );
}

/** A small "i" next to a label, for how a number is worked out. Never for something people need to know. */
export function InfoTip({ title, body }: { title: string; body: string }) {
  return (
    <Tooltip text={title} body={body}>
      <button type="button" aria-label={title} className="focus-ring relative grid size-4 shrink-0 place-items-center rounded-full text-ink-3 transition-colors before:absolute before:-inset-1.5 hover:text-ink">
        <Info aria-hidden className="size-3.5" strokeWidth={1.75} />
      </button>
    </Tooltip>
  );
}

/* ---------- Hover card ---------- a closer look at a record without leaving the page */
export function HoverCard({ trigger, children }: { trigger: ReactNode; children: ReactNode }) {
  const density = useDensity();
  return (
    <RHoverCard.Root openDelay={250} closeDelay={120}>
      <RHoverCard.Trigger asChild>{trigger}</RHoverCard.Trigger>
      <RHoverCard.Portal>
        <RHoverCard.Content {...density} align="start" sideOffset={8} collisionPadding={12} className={cn(FLOAT, "w-72 origin-(--radix-hover-card-content-transform-origin) p-4")}>{children}</RHoverCard.Content>
      </RHoverCard.Portal>
    </RHoverCard.Root>
  );
}
