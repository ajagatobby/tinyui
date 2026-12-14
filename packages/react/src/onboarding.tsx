"use client";

import { ImagePlus, type LucideIcon } from "lucide-react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "./button.tsx";
import { cn } from "./cn.ts";
import { Panel, PanelGrid } from "./data.tsx";
import { EXIT, MOVE, Swap } from "./motion.tsx";
import { SidebarBrand, SidebarTitle, SidebarGroup, SidebarItem } from "./shell.tsx";

/* Onboarding: one question per screen on the left, and on the right the product itself, filling in with the answers.
 * People see each step once, so this is the one place in an app where motion may take its time a little. */

/** Short bars, the current one longer. `step` counts from 1. Black, like Steps: blue is for focus and checked things. */
export function StepBar({ step, total, className }: { step: number; total: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 type-control text-ink-3", className)}>
      <span aria-hidden className="flex gap-0.5">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={cn("h-1 rounded-full transition-[width,background-color] duration-300 ease-move", i + 1 === step ? "w-7.5" : "w-4.5", i < step ? "bg-ink-strong" : "bg-track")} />
        ))}
      </span>
      <span className="tabular-nums">Step {step} of {total}</span>
    </div>
  );
}

// Going on comes in from the right, going back from the left. A short shift with a little blur, not a full slide:
// the two steps look alike, so a long trip would only be noise.
const STEP = {
  from: (way: number) => ({ opacity: 0, x: way * 24, filter: "blur(4px)" }),
  at: { opacity: 1, x: 0, filter: "blur(0px)" },
  to: (way: number) => ({ opacity: 0, x: way * -24, filter: "blur(4px)", transition: { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const } }),
};

/** The frame. Change `step` and the content swaps in the right direction. When `step` passes `total` the bars go
 * away, for a last "all set" screen. Step 0 has none either: use it to say welcome. Without `preview` the form sits in the middle. A `scene` is a picture in its own frame
 * instead of a doorway to the product. Narrow screens leave it out, or show it under a short step with `sceneBelow`. `footer` is for small things like signing out. Set the height with `className`. */
export function Onboarding({ logo, step, total, preview, scene, sceneBelow, footer, className, children }: { logo: ReactNode; step: number; total: number; preview?: ReactNode; scene?: ReactNode; sceneBelow?: boolean; footer?: ReactNode; className?: string; children: ReactNode }) {
  const [last, setLast] = useState({ step, way: 1, moved: false });
  if (last.step !== step) setLast({ step, way: step > last.step ? 1 : -1, moved: true });
  return (
    <div className={cn("@container overflow-clip bg-raised", className)}>
      <div className={cn("grid h-full min-h-[inherit]", scene ? "@3xl:grid-cols-2" : preview ? "@3xl:grid-cols-[minmax(0,55fr)_minmax(0,45fr)]" : "grid-cols-1")}>
        <div className={cn("flex min-w-0 flex-col px-6 pt-6 @3xl:px-8 @3xl:pt-8 @5xl:px-12", footer ? "pb-6" : "pb-16 @3xl:pb-24")}>
          <header className="mx-auto flex h-6 w-full max-w-111 items-center justify-between">
            {logo}
            {step > 0 && step <= total && <StepBar step={step} total={total} />}
          </header>
          {/* As tall as the column, so a step that leaves keeps its place while the next one is taller or shorter. */}
          <div className="relative mx-auto flex w-full max-w-111 flex-1 flex-col justify-center pt-10">
            <AnimatePresence mode="popLayout" initial={false} custom={last.way}>
              <motion.div key={step} custom={last.way} variants={STEP} initial="from" animate="at" exit="to" transition={{ type: "spring", duration: 0.4, bounce: 0 }} className="w-full">
                <FocusOnArrival on={last.moved}>{children}</FocusOnArrival>
              </motion.div>
            </AnimatePresence>
          </div>
          {scene && sceneBelow && <div className="mx-auto mt-10 h-100 w-full max-w-111 @3xl:hidden">{scene}</div>}
          {footer && <footer className="mx-auto mt-10 flex w-full max-w-111 items-center justify-between gap-4 type-small text-ink-3">{footer}</footer>}
        </div>
        {scene && <div className="sticky top-0 hidden max-h-dvh min-h-0 p-3 @3xl:block">{scene}</div>}
        {preview && <div className="relative hidden min-h-0 overflow-hidden border-l border-line bg-canvas @3xl:block">{preview}</div>}
      </div>
    </div>
  );
}

/** A new step starts in its first text field, or on its title so a screen reader says where you are. */
function FocusOnArrival({ on, children }: { on: boolean; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (on) (box.current?.querySelector<HTMLElement>("input:not([type=file],[type=radio],[type=checkbox],[aria-hidden]), textarea") ?? box.current?.querySelector<HTMLElement>("h1, h2"))?.focus({ preventScroll: true });
  }, [on]);
  return <div ref={box}>{children}</div>;
}

/** One step: a sentence, its fields, and what to do next. The title says what to do, `body` carries on in grey.
 * It is the title of the page. Inside a page that has one already, pass `heading="h2"`. */
export function OnboardingStep({ title, heading: Heading = "h1", body, action = "Continue", onSubmit, onBack, onSkip, loading, disabled, children }: { title: string; heading?: "h1" | "h2"; body?: string; action?: string; onSubmit: () => void; onBack?: () => void; onSkip?: () => void; loading?: boolean; disabled?: boolean; children?: ReactNode }) {
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <Heading tabIndex={-1} className="type-lead text-ink-strong outline-none">
        {title} {body && <span className="text-ink-3">{body}</span>}
      </Heading>
      {children && <div className="mt-8 grid grid-cols-1 gap-6">{children}</div>}
      <div className="mt-8 flex items-center gap-2">
        <Button type="submit" size="lg" variant="primary" loading={loading ?? false} disabled={disabled}>{action}</Button>
        {onBack && <Button size="lg" variant="ghost" onClick={onBack}>Back</Button>}
        {onSkip && <Button size="lg" variant="ghost" onClick={onSkip} className="ml-auto">Skip for now</Button>}
      </div>
    </form>
  );
}

/** A square logo. Shows the first letter of the name until there is a picture. The app stores the file. */
export function LogoPicker({ src, name, label, onFile }: { src?: string; name?: string; label: string; onFile: (file: File) => void }) {
  return (
    <label className="group/logo flex w-fit cursor-pointer items-center gap-4 rounded-panel pr-2 type-control text-ink focus-ring-within">
      <span className="relative size-11.5 overflow-hidden rounded-panel transition-[scale] duration-150 group-active/logo:scale-[0.97]">
        <Swap id={src ?? "letter"} className="size-full"><LogoTile src={src} name={name} className="size-11.5 text-[calc(20px+var(--type-plus))]" /></Swap>
        <span aria-hidden className="absolute inset-0 grid place-items-center bg-black/50 text-white opacity-0 transition-opacity duration-150 group-hover/logo:opacity-100"><ImagePlus className="size-4.5" strokeWidth={1.75} /></span>
      </span>
      <span>
        {label}
        <span className="mt-0.5 block type-text leading-4.5! text-ink-3">{src ? "Change picture" : "Upload a square picture"}</span>
      </span>
      <input
        type="file"
        accept="image/*"
        aria-label={label}
        className="sr-only"
        onChange={(e) => {
          if (e.target.files?.[0]) onFile(e.target.files[0]);
          e.target.value = "";
        }}
      />
    </label>
  );
}

function LogoTile({ src, name, className }: { src?: string; name?: string; className?: string }) {
  if (src) return <img src={src} alt="" className={cn("object-cover", className)} />;
  return <span aria-hidden className={cn("grid place-items-center bg-solid leading-none font-semibold text-on-ink", className)}>{name?.trim().charAt(0).toUpperCase() || <ImagePlus className="size-[45%]" strokeWidth={1.75} />}</span>;
}

/* ---------- Preview ---------- */
export type PreviewGroup = { label?: string; items: { id: string; label: string; icon?: LucideIcon; trailing?: string }[] };

/** The product, seen through a doorway: cut off on the right and fading out at the bottom. The sidebar is the real one,
 * at its real size, so it can never look different from the product. The name is live, and rows slide in as they are
 * chosen. `rail` is for products with a column of areas: pass them in order, the first one is open. `children` is the page inside, if the answers show up there too. Only a picture: `inert` keeps the
 * keyboard and screen readers out. */
export function AppPreview({ name, logo, rail, groups, page = "Home", pageIcon: PageIcon, children }: { name: string; logo?: string; rail?: { id: string; label: string; icon: LucideIcon }[]; groups: PreviewGroup[]; page?: string; pageIcon?: LucideIcon; children?: ReactNode }) {
  return (
    <MotionConfig transition={MOVE}>
      <div inert className="absolute inset-0 overflow-hidden select-none [mask-image:linear-gradient(to_bottom,#000_65%,transparent_98%)]">
        <div className="absolute top-[12%] left-[12%] flex h-full w-240 rounded-tl-panel border-t border-l border-line-strong bg-canvas">
          {rail && (
            <div className="flex w-12 shrink-0 flex-col items-center pt-2">
              <LogoTile src={logo} name={name} className="size-6 rounded-inner text-[calc(11px+var(--type-plus))]" />
              <div className="mt-3">
                {rail.map(({ id, icon: Icon }, i) => (
                  <motion.span key={id} layout="position" className={cn("mb-1 grid size-8 place-items-center rounded-control", i === 0 ? "bg-selected text-ink" : "text-ink-3")}><Icon className="size-4.5" strokeWidth={1.75} /></motion.span>
                ))}
              </div>
            </div>
          )}
          <div className={cn("w-60 shrink-0 px-2 pt-2", rail && "border-l border-line")}>
            {/* The name follows the keys one to one. Any easing here would feel like lag. */}
            {rail ? <SidebarTitle title={page} /> : <SidebarBrand logo={<Swap id={logo ?? "letter"}><LogoTile src={logo} name={name} className="size-5 rounded-chip text-[calc(11px+var(--type-plus))]" /></Swap>} name={name.trim() || "Your store"} />}
            <div className="pt-3">
              <AnimatePresence initial={false}>
                {groups.filter((g) => g.items.length).map((g, i) => (
                  <motion.div key={g.label ?? "main"} {...ROW} className="overflow-hidden">
                    <div className={cn(i > 0 && "pt-4")}>
                      <SidebarGroup label={g.label}>
                        <div>
                          <AnimatePresence initial={false}>
                            {g.items.map(({ id, label, icon, trailing }) => (
                              <motion.div key={id} {...ROW} className="overflow-hidden">
                                <div className="pb-px"><SidebarItem as="div" icon={icon} label={label} trailing={trailing} selected={label === page} /></div>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>
                      </SidebarGroup>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
          <div className="min-w-0 flex-1 pt-2">
            <div className="h-full overflow-hidden rounded-tl-panel border-t border-l border-line bg-raised">
              <div className="flex h-10 items-center gap-2 border-b border-line px-3 type-control text-ink">
                {PageIcon && <PageIcon className="size-4 text-ink-3" strokeWidth={1.75} />}
                {page}
              </div>
              {children ?? <EmptyOverview />}
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

const ROW = { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1 }, exit: { height: 0, opacity: 0, transition: EXIT } };
const Bar = ({ className }: { className: string }) => <span className={cn("block shrink-0 rounded-chip bg-field", className)} />;

/** An overview page with nothing in it yet: figures, a chart, a table. */
function EmptyOverview() {
  return (
    <>
      <PanelGrid className="grid-cols-3 border-b border-line">
        {[0, 1, 2].map((n) => <Panel key={n} className="gap-3"><Bar className="h-2.5 w-16" /><Bar className="h-5 w-24" /></Panel>)}
        <Panel className="col-span-3">
          <Bar className="h-2.5 w-28" />
          <span className="mt-6 flex h-36 items-end gap-5">{[45, 80, 62, 100, 74, 90, 58, 84, 66, 92].map((h) => <span key={h} className="w-9 rounded-mark bg-field" style={{ height: `${h}%` }} />)}</span>
        </Panel>
      </PanelGrid>
      {[0, 1, 2, 3, 4, 5].map((n) => <div key={n} className="flex h-11 items-center gap-3 border-b border-line px-4"><Bar className="size-4 rounded-mark" /><Bar className="h-2.5 w-28" /><Bar className="ml-auto h-2.5 w-12" /></div>)}
    </>
  );
}

/* ---------- Mail ---------- */

/** "We sent you an email", shown as it happens: the mail lands on top of an inbox and pushes the rest down. Use the
 * real subject, so people know what to look for. Raise `count` each time you send again: the old one turns grey.
 * Only a picture, so say the same in words beside it. */
export function MailArrival({ logo, subject, preview, count = 1, className }: { logo: ReactNode; subject: string; preview: string; count?: number; className?: string }) {
  const still = useReducedMotion();
  return (
    <div aria-hidden className={cn("h-41 overflow-hidden rounded-panel border border-line select-none [mask-image:linear-gradient(to_bottom,#000_45%,transparent_98%)]", className)}>
      {/* Two at most: the one that counts, and the one it replaced. */}
      <AnimatePresence>
        {[count, count - 1].filter((n) => n > 0).map((n) => {
          const fresh = n === count;
          return (
            <motion.div
              key={n}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ opacity: 0, transition: EXIT }}
              // The first one waits a moment, so you see the inbox before something arrives in it.
              // With reduced motion it makes room at once and only fades in.
              transition={still ? { duration: 0.2, height: { duration: 0 } } : { type: "spring", duration: 0.5, bounce: 0, delay: n === 1 ? 0.35 : 0 }}
              className="overflow-hidden"
            >
              <div className="flex h-16 items-center gap-3 border-b border-line px-4">
                <span className={cn("grid size-8 shrink-0 place-items-center transition-opacity duration-300", !fresh && "opacity-45")}>{logo}</span>
                <span className="min-w-0 flex-1">
                  <span className={cn("block truncate type-control transition-colors duration-300", fresh ? "text-ink-strong" : "text-ink-3")}>{subject}</span>
                  <span className="mt-0.5 block truncate type-text leading-4.5! text-ink-3">{preview}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2 self-start pt-3.5 type-small text-ink-3">
                  {fresh ? "Now" : "Earlier"}
                  <span className={cn("size-1.5 rounded-full bg-accent transition-opacity duration-300", !fresh && "opacity-0")} />
                </span>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
      {["w-32", "w-24", "w-36"].map((w) => (
        <div key={w} className="flex h-16 items-center gap-3 border-b border-line px-4">
          <Bar className="size-8 rounded-control!" />
          <span className="grid flex-1 gap-2"><Bar className={cn("h-2.5", w)} /><Bar className="h-2 w-4/5" /></span>
          <Bar className="mt-4 h-2 w-8 self-start" />
        </div>
      ))}
    </div>
  );
}
