"use client";

import { useCallback, useEffect, useRef, type ComponentPropsWithRef, type CSSProperties, type ElementType } from "react";
import { cn } from "./cn.ts";

const END = 4; // between the thumb and the ends of its track, as in scroll.css
const LEAST = 28; // the shortest thumb: one row, so there is always something to grab
const LINGER = 800; // how long it stays after the last movement

type Props<E extends ElementType> = {
  /** What scrolls, when it is not a plain box: "nav", a list from a library. */
  as?: E;
  /** The outside: its place and size on the page (`min-h-0 flex-1`, `max-h-64`). */
  className?: string;
  /** The inside, which scrolls: padding and the layout of the content. */
  view?: string;
  /** How far down the bar begins, for a header that stays in place. */
  start?: string;
} & Omit<ComponentPropsWithRef<E>, "as" | "className">;

/** Anything that can get longer than its box. The browser does the scrolling, so the wheel, touch, keys and focus all
 * work as usual; this only draws the bar. Other props (`ref`, `role`, `tabIndex`) go to the part that scrolls. */
export function ScrollArea<E extends ElementType = "div">({ as, className, view, start, ref, children, ...rest }: Props<E>) {
  const As: ElementType = as ?? "div";
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLElement>(null);
  const barY = useRef<HTMLDivElement>(null);
  const barX = useRef<HTMLDivElement>(null);

  const setInner = useCallback(
    (el: HTMLElement | null) => {
      inner.current = el;
      if (typeof ref === "function") return ref(el);
      if (ref) ref.current = el;
    },
    [ref],
  );

  useEffect(() => {
    const area = box.current!;
    const el = inner.current!;
    const stop = new AbortController();
    const { signal } = stop;
    let idle: ReturnType<typeof setTimeout>;

    // Both directions work the same, with other names. Everything is set on the elements: scrolling draws nothing again.
    const axes = [
      { name: "y", bar: barY.current!, track: 0, thumb: 0, range: 0 },
      { name: "x", bar: barX.current!, track: 0, thumb: 0, range: 0 },
    ];
    type Axis = (typeof axes)[number];

    const place = () => {
      for (const a of axes) {
        if (!a.range) continue;
        const at = Math.min(1, Math.max(0, (a.name === "y" ? el.scrollTop : el.scrollLeft) / a.range));
        const px = at * (a.track - a.thumb);
        (a.bar.firstElementChild as HTMLElement).style.transform = a.name === "y" ? `translateY(${px}px)` : `translateX(${px}px)`;
      }
    };
    // Without anything in it to focus, the arrow keys could not reach it in every browser.
    const asked = el.hasAttribute("tabindex");
    const reach = () => {
      if (asked) return;
      if (axes.some((a) => a.range) && !el.querySelector("a[href], button, input, select, textarea, [tabindex]:not([data-reach])")) {
        el.tabIndex = 0;
        el.dataset.reach = "";
      } else if (el.dataset.reach !== undefined) {
        el.removeAttribute("tabindex");
        delete el.dataset.reach;
      }
    };
    const measure = () => {
      const style = getComputedStyle(el);
      for (const a of axes) {
        const y = a.name === "y";
        const seen = y ? el.clientHeight : el.clientWidth;
        const all = y ? el.scrollHeight : el.scrollWidth;
        const can = /auto|scroll/.test(y ? style.overflowY : style.overflowX);
        a.range = can && all - seen > 1 ? all - seen : 0;
        area.toggleAttribute(`data-${a.name}`, a.range > 0);
      }
      // After both, because each bar makes room for the other.
      for (const a of axes) {
        if (!a.range) continue;
        const y = a.name === "y";
        const seen = y ? el.clientHeight : el.clientWidth;
        a.track = Math.max(0, (y ? a.bar.clientHeight : a.bar.clientWidth) - END * 2);
        a.thumb = Math.min(a.track, Math.max(LEAST, (a.track * seen) / (seen + a.range)));
        (a.bar.firstElementChild as HTMLElement).style[y ? "height" : "width"] = `${a.thumb}px`;
      }
      place();
      reach();
    };

    el.addEventListener(
      "scroll",
      () => {
        place();
        area.toggleAttribute("data-scrolling", true);
        clearTimeout(idle);
        idle = setTimeout(() => area.toggleAttribute("data-scrolling", false), LINGER);
      },
      { passive: true, signal },
    );
    area.addEventListener("pointerenter", measure, { signal });

    const drag = (a: Axis) => {
      const y = a.name === "y";
      let hold = 0; // where on the thumb it was picked up
      const go = (e: PointerEvent) => {
        const r = a.bar.getBoundingClientRect();
        const at = (y ? e.clientY - r.top : e.clientX - r.left) - END - hold;
        const to = (at / Math.max(1, a.track - a.thumb)) * a.range;
        el.scrollTo({ [y ? "top" : "left"]: to, behavior: "instant" });
      };
      a.bar.addEventListener(
        "pointerdown",
        (e) => {
          if (e.button) return;
          e.preventDefault(); // keeps the focus and the selected text where they are
          const t = a.bar.firstElementChild!.getBoundingClientRect();
          const on = y ? e.clientY - t.top : e.clientX - t.left;
          // Beside the thumb: it comes to the pointer, and can be dragged on from there.
          hold = on >= 0 && on <= a.thumb ? on : a.thumb / 2;
          a.bar.setPointerCapture(e.pointerId);
          a.bar.toggleAttribute("data-drag", true);
          go(e);
        },
        { signal },
      );
      a.bar.addEventListener("pointermove", (e) => a.bar.hasPointerCapture(e.pointerId) && go(e), { signal });
      a.bar.addEventListener("lostpointercapture", () => a.bar.toggleAttribute("data-drag", false), { signal });
      // The bar lies over the content, so the wheel has to be passed on. At the end it goes on to the page, as usual.
      a.bar.addEventListener(
        "wheel",
        (e) => {
          if (e.ctrlKey) return;
          const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientHeight : 1;
          const { scrollTop, scrollLeft } = el;
          el.scrollBy({ top: e.deltaY * unit, left: e.deltaX * unit, behavior: "instant" });
          if (el.scrollTop !== scrollTop || el.scrollLeft !== scrollLeft) e.preventDefault();
        },
        { passive: false, signal },
      );
    };
    axes.forEach(drag);

    // The box changes size, or what is in it does, or something is added.
    const sizes = new ResizeObserver(measure);
    const watch = () => {
      sizes.disconnect();
      sizes.observe(el);
      for (const child of el.children) sizes.observe(child);
    };
    const parts = new MutationObserver(watch);
    parts.observe(el, { childList: true });
    watch();

    return () => {
      stop.abort();
      clearTimeout(idle);
      sizes.disconnect();
      parts.disconnect();
    };
  }, []);

  return (
    <div ref={box} className={cn("scroll-area", className)} style={start ? ({ "--scroll-start": start } as CSSProperties) : undefined}>
      <As ref={setInner} className={cn("scroll-view", view)} {...rest}>
        {children}
      </As>
      <div ref={barY} aria-hidden data-axis="y" className="scroll-bar"><div className="scroll-thumb" /></div>
      <div ref={barX} aria-hidden data-axis="x" className="scroll-bar"><div className="scroll-thumb" /></div>
    </div>
  );
}
