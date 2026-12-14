"use client";

import { animate, motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "./cn.ts";
import { Status, type Tone } from "./data.tsx";
import { useDensity } from "./density.tsx";
import { MOVE } from "./motion.tsx";
import { ScrollArea } from "./scroll-area.tsx";

/* ---------- Board ---------- work in columns, moved by hand. The card you lift follows the pointer and leans into the
 * throw, the others make room right away, and it lands where the gap is. With the keyboard: Space lifts a card, the
 * arrow keys move it, Space puts it down and Escape takes it back. */
export type BoardColumn = { value: string; title: string; tone?: Tone };
type Spot = { column: string; index: number };
type Lift = Spot & { id: string; hand: boolean };
type Float = { width: number; height: number; landing: boolean };

export function Board<T extends { id: string; column: string }>({ columns, cards, onMove, name, label, children, className }: { columns: BoardColumn[]; cards: T[]; onMove: (id: string, to: Spot) => void; name: (card: T) => string; label: string; children: (card: T) => ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const density = useDensity();
  const [lift, setLift] = useState<Lift | null>(null);
  const [float, setFloat] = useState<Float | null>(null);
  const [said, setSaid] = useState("");
  const cancel = useRef<() => void>(undefined); // puts everything back when the board goes away mid-drag
  useEffect(() => () => cancel.current?.(), []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const lean = useSpring(useTransform(useVelocity(x), [-1600, 0, 1600], [-5, 0, 5], { clamp: true }), { stiffness: 320, damping: 30 });

  // Where every card is right now, with the lifted one at the place it would land.
  const inColumn = (column: string) => {
    const list = cards.filter((c) => c.column === column && c.id !== lift?.id);
    const held = lift?.column === column && cards.find((c) => c.id === lift.id);
    return held ? [...list.slice(0, lift.index), held, ...list.slice(lift.index)] : list;
  };
  const home = (card: T): Spot => ({ column: card.column, index: cards.filter((c) => c.column === card.column).indexOf(card) });
  const slot = (id: string) => root.current?.querySelector<HTMLElement>(`[data-card="${CSS.escape(id)}"]`);
  const speak = (card: T, to: Spot, how: string) => setSaid(`${name(card)} ${how} ${columns.find((c) => c.value === to.column)?.title}, place ${to.index + 1}`);

  /** The column under the pointer, and how many of its cards are above it. */
  const spotAt = (px: number, py: number, id: string): Spot | undefined => {
    const all = [...(root.current?.querySelectorAll<HTMLElement>("[data-column]") ?? [])];
    const col = all.find((el) => {
      const r = el.getBoundingClientRect();
      return px >= r.left && px <= r.right;
    });
    if (!col) return;
    const others = [...col.querySelectorAll<HTMLElement>("[data-card]")].filter((el) => el.dataset.card !== id);
    // offsetTop, not the box on screen: that one is still moving while the cards make room.
    const top = col.getBoundingClientRect().top;
    return { column: col.dataset.column!, index: others.filter((el) => top + el.offsetTop + el.offsetHeight / 2 < py).length };
  };

  const down = (e: ReactPointerEvent<HTMLElement>, card: T) => {
    if (e.button !== 0 || float || (e.target as HTMLElement).closest("button, a, input, select, textarea")) return;
    const el = e.currentTarget;
    const from = { x: e.clientX, y: e.clientY };
    const box = el.getBoundingClientRect();
    const touch = e.pointerType !== "mouse";
    let spot: Spot | undefined; // set once it is lifted
    let wait: ReturnType<typeof setTimeout>;

    const begin = () => {
      spot = home(card);
      x.jump(box.left);
      y.jump(box.top);
      setLift({ ...spot, id: card.id, hand: true });
      setFloat({ width: box.width, height: box.height, landing: false });
    };
    const move = (ev: PointerEvent) => {
      const far = Math.hypot(ev.clientX - from.x, ev.clientY - from.y);
      if (!spot) {
        // A finger that moves first wants to scroll.
        if (touch) return far > 8 && end();
        if (far < 4) return;
        begin();
      }
      x.set(box.left + ev.clientX - from.x);
      y.set(box.top + ev.clientY - from.y);
      const next = spotAt(ev.clientX, y.get() + box.height / 2, card.id);
      if (!next || (next.column === spot!.column && next.index === spot!.index)) return;
      spot = next;
      setLift({ ...next, id: card.id, hand: true });
    };
    const land = (to: Spot | undefined) => {
      end();
      if (!to) return;
      const start = home(card);
      if (to.column !== start.column || to.index !== start.index) {
        onMove(card.id, to);
        speak(card, to, "moved to");
      }
      setFloat((f) => f && { ...f, landing: true });
      requestAnimationFrame(() => {
        const at = slot(card.id);
        const done = () => {
          setLift(null);
          setFloat(null);
        };
        if (!at) return done();
        // Straight to where the gap ends up, also when it is still on its way there.
        const col = at.closest<HTMLElement>("[data-column]")!.getBoundingClientRect();
        animate(x, col.left + at.offsetLeft, MOVE);
        animate(y, col.top + at.offsetTop, { ...MOVE, onComplete: done });
      });
    };
    const up = () => land(spot);
    const key = (ev: globalThis.KeyboardEvent) => {
      if (ev.key !== "Escape" || !spot) return;
      const back = home(card);
      setLift({ ...back, id: card.id, hand: true });
      land(back);
    };
    const still = (ev: Event) => spot && ev.preventDefault();
    const end = () => {
      clearTimeout(wait);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("keydown", key);
      window.removeEventListener("touchmove", still);
      document.body.style.removeProperty("user-select");
      cancel.current = undefined;
    };
    if (touch) wait = setTimeout(begin, 220);
    cancel.current = end;
    document.body.style.setProperty("user-select", "none");
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("keydown", key);
    window.addEventListener("touchmove", still, { passive: false });
  };

  const key = (e: KeyboardEvent, card: T) => {
    if (e.target !== e.currentTarget || float) return;
    const held = lift?.id === card.id;
    if (e.key === " ") {
      e.preventDefault();
      if (held) {
        onMove(card.id, { column: lift.column, index: lift.index });
        speak(card, lift, "put down in");
        setLift(null);
      } else {
        setLift({ ...home(card), id: card.id, hand: false });
        speak(card, home(card), "picked up from");
      }
      return;
    }
    if (!held) return;
    if (e.key === "Escape" || e.key === "Tab") {
      setLift(null);
      setSaid(`${name(card)} is back where it was`);
      return;
    }
    const c = columns.findIndex((v) => v.value === lift.column);
    const by = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (!by) return;
    e.preventDefault();
    const column = columns[Math.min(columns.length - 1, Math.max(0, c + by[0]))].value;
    const room = cards.filter((v) => v.column === column && v.id !== card.id).length;
    const to = { column, index: Math.min(room, Math.max(0, lift.index + by[1])) };
    setLift({ ...to, id: card.id, hand: false });
    speak(card, to, "now in");
  };
  // In another column it is a new element, so the focus has to come along.
  const byKey = lift && !lift.hand ? `${lift.id} ${lift.column}` : "";
  useEffect(() => {
    if (byKey) slot(byKey.slice(0, byKey.lastIndexOf(" ")))?.focus();
  }, [byKey]);

  const flying = float && lift && cards.find((c) => c.id === lift.id);
  return (
    <ScrollArea className={className}>
      <div ref={root} role="group" aria-label={label} className="grid w-full auto-cols-[minmax(calc(var(--spacing)*49),1fr)] grid-flow-col gap-3">
        {columns.map((c) => {
          const list = inColumn(c.value);
          return (
            <section key={c.value} aria-label={c.title} className="flex min-w-0 flex-col rounded-panel bg-canvas p-2">
              <header className="flex h-8 shrink-0 items-center justify-between px-2 type-control text-ink">
                {c.tone ? <Status tone={c.tone}>{c.title}</Status> : c.title}
                <span className="tabular-nums text-ink-3">{list.length}</span>
              </header>
              <ul data-column={c.value} className="relative flex min-h-24 flex-1 flex-col gap-2 pt-1">
                {list.map((card) => {
                  const held = lift?.id === card.id;
                  const gone = held && lift.hand;
                  return (
                    <motion.li
                      key={card.id}
                      layout="position"
                      transition={MOVE}
                      data-card={card.id}
                      tabIndex={0}
                      aria-label={name(card)}
                      aria-roledescription="Card. Space to pick up"
                      onPointerDown={(e) => down(e, card)}
                      onKeyDown={(e) => key(e, card)}
                      onBlur={() => held && !lift.hand && !document.hidden && setTimeout(() => setLift((l) => (l && !l.hand && document.activeElement !== slot(l.id) ? null : l)))}
                      className={cn("focus-ring relative cursor-grab rounded-control border select-none [-webkit-touch-callout:none]", gone ? "border-transparent bg-selected" : "border-line bg-raised", held && !gone && "z-1 shadow-pop")}
                    >
                      <div className={cn(gone && "invisible")}>{children(card)}</div>
                    </motion.li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
      {flying && createPortal(
        <motion.div {...density} inert style={{ x, y, rotate: lean, width: float.width, height: float.height }} className="fixed top-0 left-0 z-overlay cursor-grabbing">
          <motion.div initial={{ scale: 1 }} animate={{ scale: float.landing ? 1 : 1.03 }} transition={MOVE} className="h-full rounded-control bg-pop shadow-pop">{children(flying)}</motion.div>
        </motion.div>,
        document.body,
      )}
      <span role="status" className="sr-only">{said}</span>
    </ScrollArea>
  );
}
