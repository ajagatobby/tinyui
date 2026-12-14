import type { LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { ButtonIcon } from "./button-icon.tsx";
import { cn } from "./cn.ts";

// No "use client" here on purpose: a server page can pass an icon component to these, which it cannot do
// with client components.

/* ---------- Button ---------- sm 24 · md 28 (default) · lg 32 (forms, dialogs) */
export type ButtonVariant = "primary" | "outline" | "soft" | "ghost" | "danger" | "dangerSolid";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT: Record<ButtonVariant, string> = {
  primary: "bg-solid text-on-ink hover:bg-solid-hover",
  outline: "border border-line-strong bg-raised text-ink hover:bg-hover",
  soft: "bg-field text-ink hover:bg-selected",
  ghost: "text-ink-3 hover:bg-hover hover:text-ink",
  danger: "bg-bad-soft text-bad-ink hover:brightness-97 dark:hover:brightness-115",
  // Only inside a confirmation, where it is the main action.
  dangerSolid: "bg-bad-solid text-white hover:bg-bad-solid-hover",
};
const SIZE: Record<ButtonSize, string> = { sm: "h-6 px-2 type-small", md: "h-7 px-2.5 type-control", lg: "h-8 px-3 type-control" };

export function buttonClass(variant: ButtonVariant = "outline", size: ButtonSize = "md", className?: string) {
  return cn(
    "focus-ring inline-flex shrink-0 items-center justify-center gap-1.5 rounded-control whitespace-nowrap select-none transition-[color,background-color,border-color,filter,scale] duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45",
    VARIANT[variant],
    SIZE[size],
    className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: ButtonSize; icon?: LucideIcon; loading?: boolean; ref?: ComponentProps<"button">["ref"] };

export function Button({ variant, size, icon: Icon, loading, disabled, className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={buttonClass(variant, size, className)} {...rest}>
      {/* Only buttons that can load pay for the animation. */}
      {loading === undefined ? Icon && <Icon aria-hidden className="size-3.5 shrink-0" strokeWidth={1.75} /> : <ButtonIcon loading={loading} spinner={<Spinner />}>{Icon && <Icon aria-hidden className="size-3.5 shrink-0" strokeWidth={1.75} />}</ButtonIcon>}
      {children}
    </button>
  );
}

/** Square icon button. `label` is required: it is the accessible name. */
export function IconButton({ icon: Icon, label, variant = "ghost", className, ...rest }: Omit<ButtonProps, "size" | "children" | "loading"> & { icon: LucideIcon; label: string }) {
  return (
    <button type="button" aria-label={label} className={buttonClass(variant, "md", cn("w-7 px-0!", className))} {...rest}>
      <Icon aria-hidden className="size-4" strokeWidth={1.75} />
    </button>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="inline-grid h-4.5 min-w-4.5 place-items-center rounded-mark bg-field px-1 font-sans text-[calc(11px+var(--type-plus))] leading-none font-medium text-ink-3">{children}</kbd>;
}

export function Spinner({ label, className }: { label?: string; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cn("size-3.5 shrink-0 animate-spin", className)} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <circle cx="8" cy="8" r="6" opacity={0.25} />
      <path d="M8 2a6 6 0 0 1 6 6" />
    </svg>
  );
}
