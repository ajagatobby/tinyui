"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";

/* What the live charts share. They move by themselves only while somebody can see them, never with reduced motion on,
 * and they let go as soon as a person takes over. */

/** True while the element is on screen. */
export function useSeen(ref: RefObject<Element | null>) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const look = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    look.observe(ref.current);
    return () => look.disconnect();
  }, [ref]);
  return seen;
}

/** A place between 0 and 1 that moves by itself. "round" starts over, like a clock; "swing" goes back and forth and slows
 * down at the ends. `take` is for the person: it goes where they point, and after `release` it carries on from there. */
export function usePlay({ play, seconds, start, way }: { play?: boolean; seconds: number; start: number; way: "round" | "swing" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(start);
  const [held, setHeld] = useState(false);
  const back = useRef(false); // a swing on its way back
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  const seen = useSeen(ref);
  const still = useReducedMotion();

  useEffect(() => {
    if (!play || held || !seen || still) return;
    let frame = 0;
    let last = performance.now();
    const go = (now: number) => {
      const step = Math.min(0.05, (now - last) / 1000) / seconds; // a hidden tab does not catch up
      last = now;
      setAt((a) => {
        if (way === "round") return (a + step) % 1;
        if (a >= 0.97) back.current = true;
        if (a <= 0.03) back.current = false;
        const speed = 0.35 + 2 * Math.sqrt(Math.max(0, a * (1 - a)));
        return Math.min(1, Math.max(0, a + (back.current ? -step : step) * speed));
      });
      frame = requestAnimationFrame(go);
    };
    frame = requestAnimationFrame(go);
    return () => cancelAnimationFrame(frame);
  }, [play, held, seen, still, seconds, way]);
  useEffect(() => () => clearTimeout(wait.current), []);

  const take = (to: number) => {
    clearTimeout(wait.current);
    setHeld(true);
    setAt(way === "round" ? ((to % 1) + 1) % 1 : Math.min(1, Math.max(0, to)));
  };
  const release = () => {
    clearTimeout(wait.current);
    wait.current = setTimeout(() => setHeld(false), 1200);
  };
  return { ref, at, take, release };
}
