"use client";

import { cn, ENTER, EXIT, MotionList, MOVE, RollingNumber, Button } from "@tinyui/react";
import { motion, useReducedMotion, type Transition } from "motion/react";
import { useState, type CSSProperties, type ReactNode } from "react";
import { ANIMATIONS, CURVES, SPRINGS, TIMES, type Token } from "./tokens";
import { useMeasure, variable } from "./measure";
import { Group, Row, Rows } from "./parts";

const ms = (s = 0) => `${Math.round(s * 1000)}ms`;
const bezier = (points: number[]) => `cubic-bezier(${points.join(", ")})`;

/** One example that runs again each time: with the pointer on its row, with the keyboard on it, or with a tap. */
function useRuns() {
  const [run, setRun] = useState(0);
  return { run, again: () => setRun((n) => n + 1) };
}
// A tap already presses the example, so pointing with a finger does not count.
const pointed = (play: () => void) => (touch: boolean) => void (touch || play());
const PLAY = "focus-ring relative h-14 w-full cursor-pointer overflow-hidden rounded-control bg-canvas";

/* ---------- The three from the package ---------- imported, so what plays here is what plays in the components */
const VALUE: Record<string, Transition> = { ENTER, EXIT, MOVE };
const describe = (t: Transition) => {
  const { type, duration, bounce, ease } = t as { type?: string; duration?: number; bounce?: number; ease?: number[] };
  return type === "spring" ? `${ms(duration)}\nspring, ${bounce ? `${bounce} bounce` : "no bounce"}` : `${ms(duration)}\n${bezier(ease!)}`;
};
function Spring({ name, use }: Token) {
  const { run, again } = useRuns();
  const there = run % 2 === 1;
  const t = VALUE[name];
  return (
    <Row
        onActive={pointed(again)}
        name={name}
        use={use}
        value={describe(t)}
        column="wide"
        example={
          <button type="button" aria-label={`Play ${name}`} onClick={again} className={PLAY}>
            {name === "MOVE" ? (
              <motion.span className="absolute top-1/2 left-3 -mt-3 size-6 rounded-chip bg-solid" initial={false} animate={{ x: there ? "calc(var(--spacing) * 30)" : "0px" }} transition={t} />
            ) : (
              // It comes or goes, then is put back for the next time.
              <motion.span key={run} className="absolute inset-x-8 inset-y-2 rounded-control bg-pop shadow-pop" initial={run && name === "ENTER" ? { opacity: 0, scale: 0.95 } : false} animate={run && name === "EXIT" ? { opacity: [1, 0, 0, 1], scale: [1, 0.95, 0.95, 1] } : { opacity: 1, scale: 1 }} transition={name === "EXIT" ? { duration: 0.9, times: [0, 0.13 / 0.9, 0.8, 1] } : t} />
            )}
          </button>
        }
    />
  );
}

/* ---------- Curves ---------- drawn from the CSS, with a dot that follows them */
const points = (curve: string) => (curve.match(/-?[\d.]+/g) ?? []).map(Number);
function Curve({ name, use }: Token) {
  const { run, again } = useRuns();
  const [box, curve] = useMeasure(() => variable(`--${name}`));
  const [a, b, c, d] = points(curve);
  return (
    <Row
        onActive={pointed(again)}
        name={name}
        use={use}
        value={curve}
        column="wide"
        example={
          <button ref={box} type="button" aria-label={`Play ${name}`} onClick={again} className={PLAY}>
            <svg aria-hidden viewBox="-2 -2 36 36" className="absolute top-2 left-3 size-10" fill="none">
              <path d="M0 32V0M0 32H32" stroke="var(--color-line-strong)" />
              {d !== undefined && <path d={`M0 32C${a * 32} ${32 - b * 32} ${c * 32} ${32 - d * 32} 32 0`} stroke="var(--color-ink-strong)" strokeWidth={1.75} strokeLinecap="round" />}
            </svg>
            {/* Slower than in a component, so the curve can be seen. */}
            <span aria-hidden className="absolute top-1/2 left-18 -mt-1.5 size-3 rounded-full bg-accent" style={{ transition: `translate 600ms ${curve}`, translate: run % 2 ? "calc(var(--spacing) * 18)" : "0px" }} />
          </button>
        }
    />
  );
}

/* ---------- Ready-made in CSS ---------- */
const LOOPS = ["animate-loading", "animate-slide", "animate-travel"];
function Animation({ name, use }: Token) {
  const { run, again } = useRuns();
  const [on, setOn] = useState(false);
  const loop = LOOPS.includes(name);
  const play = () => {
    setOn(true);
    again();
  };
  const now = on ? name : "";
  const thing: ReactNode =
    name === "animate-tick" ? (
      <svg aria-hidden viewBox="0 0 10 10" className="absolute inset-0 m-auto size-6" fill="none" stroke="var(--color-accent)" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round"><path d="M1.6 5.4 4 7.7 8.4 2.6" pathLength={1} className={now} /></svg>
    ) : name === "animate-slide" ? (
      <span className="absolute inset-x-6 top-1/2 h-1 overflow-hidden rounded-full bg-track"><span className={cn("block h-full w-1/3 rounded-full bg-ink-strong", now)} /></span>
    ) : name === "animate-travel" ? (
      <span className="absolute inset-x-6 top-1/2 h-1 overflow-hidden rounded-full bg-track"><span className={cn("block h-full w-6 rounded-full bg-c1", now)} style={{ "--travel": "calc(var(--spacing) * 32)" } as CSSProperties} /></span>
    ) : name === "animate-loading" ? (
      <span className={cn("absolute inset-x-8 top-1/2 -mt-1.5 h-3 rounded-chip bg-track", now)} />
    ) : (
      <span onAnimationEnd={() => setTimeout(() => setOn(false), 300)} className={cn("absolute inset-y-2 rounded-control bg-pop shadow-pop", name.includes("sheet") ? "right-2 w-1/2" : "inset-x-8", now)} />
    );
  return (
    <Row
        onActive={pointed(play)}
        name={name}
        use={use}
        column="wide"
        read={() => {
          const all = variable(`--${name}`);
          return all === "none" ? "Off\nless motion" : `${all.match(/[\d.]+m?s/)?.[0]}${loop ? ", again and again" : ""}\n${all.match(/cubic-bezier\([^)]*\)|ease[\w-]*|linear/)?.[0] ?? "ease"}`;
        }}
        example={<button type="button" aria-label={`Play ${name}`} onClick={play} onBlur={() => loop && setOn(false)} className={PLAY}><span key={loop ? 0 : run} aria-hidden>{thing}</span></button>}
    />
  );
}

function Numbers() {
  const [n, setN] = useState(128);
  return <div className="flex items-center gap-4"><RollingNumber value={String(n)} className="type-figure text-ink-strong" /><Button onClick={() => setN(n + 17)}>Add 17</Button></div>;
}
const NAMES = ["Ada Brandt", "Noor Vos", "Tom Okafor"];
function People() {
  const [list, setList] = useState(NAMES.slice(0, 2));
  return (
    <div className="grid w-full gap-2">
      <Button className="justify-self-start" onClick={() => setList(list.length < 3 ? NAMES : NAMES.slice(0, 1))}>{list.length < 3 ? "Add" : "Remove"}</Button>
      <MotionList items={list} getKey={(p) => p}>{(p) => <p className="py-1 type-control text-ink">{p}</p>}</MotionList>
    </div>
  );
}

export function MotionPage() {
  const less = useReducedMotion();
  return (
    <>
      <Group title="How much" note="Before you add any, ask how often people will see it.">
        <ul className="divide-y divide-line rounded-panel border border-line">
          {TIMES.map((t) => (
            <li key={t.name} className="flex flex-col justify-between gap-x-6 gap-y-1 px-4 py-3 sm:flex-row sm:items-center">
              <div className="sm:max-w-[48ch]"><p className="type-control text-ink-strong">{t.name}</p><p className="mt-0.5 type-text text-ink-2">{t.use}</p></div>
              <p className="type-small text-ink tabular-nums">{t.time}</p>
            </li>
          ))}
        </ul>
      </Group>
      <Group title="For Motion" note="Import these and pass them as the transition. Point at a row, or press its example, to play it.">
        <Rows>{SPRINGS.map((s) => <Spring key={s.name} {...s} />)}</Rows>
      </Group>
      <Group title="Curves for CSS" note="For colours and hover, plain ease at 150ms is the default. Never ease-in: it feels late.">
        <Rows>{CURVES.map((s) => <Curve key={s.name} {...s} />)}</Rows>
      </Group>
      <Group title="Ready-made in CSS">
        <Rows>{ANIMATIONS.map((s) => <Animation key={s.name} {...s} />)}</Rows>
      </Group>
      <Group title="Ready-made components">
        <Rows>
          <Row name="RollingNumber" use="A number that changes. Its digits roll up when it grows and down when it shrinks." column="wide" example={<Numbers />} />
          <Row name="MotionList" use="A short list people edit. The gap opens and closes, so nothing jumps." column="wide" example={<People />} />
        </Rows>
      </Group>
      <Group title="Less motion" note="Some people ask their system for less motion, because it makes them ill. Then everything here stops travelling and only fades. You do not have to do anything for it: UIProvider and the styles follow the setting.">
        <Rows><Row name="prefers-reduced-motion" use="What your own system asks for right now." value={less ? "Less motion" : "All motion"} /></Rows>
      </Group>
    </>
  );
}
