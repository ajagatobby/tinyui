"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { cn } from "../cn.ts";
import type { Slot } from "./core.tsx";

/* ---------- Pulse grid ---------- a field of cells that answers every event with a ripple. Change `beat` when something
 * happens: an order, a visit, a request. It shows that things are coming in and how fast, not how many: put the number
 * beside it. Drawn on a canvas, and only while something moves. */
const CELL = 10;
const SPACE = 4;

export function PulseGrid({ beat, label, slot: s = 1, height = 168, className }: { beat: number; label: string; slot?: Slot; height?: number; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const tools = useRef<{ ping: (x: number, y: number) => void; hover: (x: number, y: number) => void; random: (seed: number) => void }>(undefined);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let cols = 0;
    let rows = 0;
    let pitch = { x: 1, y: 1 };
    let heat = new Float32Array(0); // how warm each cell still is
    let waves: { x: number; y: number; from: number }[] = [];
    let mouse = { x: -99, y: -99 };
    let frame = 0;
    let last = 0;

    const draw = (now: number) => {
      const time = Math.min(0.05, (now - last) / 1000);
      last = now;
      const look = getComputedStyle(el);
      const [rest, lit] = [look.getPropertyValue("--color-selected"), look.getPropertyValue(`--color-c${s}`)];
      waves = waves.filter((w) => now - w.from < 2200);
      ctx.clearRect(0, 0, el.clientWidth, el.clientHeight);
      let busy = waves.length > 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          let glow = 0.8 * Math.exp(-((c - mouse.x) ** 2 + (r - mouse.y) ** 2) / 5);
          for (const w of waves) {
            const age = (now - w.from) / 1000;
            const far = Math.hypot(c - w.x, r - w.y);
            if (!still.matches) glow += 0.9 * Math.exp(-((far - age * 11) ** 2) / 2.2) * Math.exp(-age * 1.9);
          }
          heat[i] = Math.max(heat[i] * Math.exp(-time * 3.2), Math.min(1, glow));
          if (heat[i] > 0.012) busy = true;
          const size = CELL * (0.82 + 0.3 * heat[i]);
          const x = c * pitch.x + (CELL - size) / 2;
          const y = r * pitch.y + (CELL - size) / 2;
          ctx.beginPath();
          ctx.roundRect(x, y, size, size, 3);
          ctx.globalAlpha = 1;
          ctx.fillStyle = rest;
          ctx.fill();
          if (heat[i] > 0.012) {
            ctx.globalAlpha = heat[i];
            ctx.fillStyle = lit;
            ctx.fill();
          }
        }
      }
      frame = busy ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const ping = (x: number, y: number) => {
      const [c, r] = [Math.floor(x), Math.floor(y)];
      if (c < 0 || r < 0 || c >= cols || r >= rows) return;
      heat[r * cols + c] = 1;
      waves.push({ x: c, y: r, from: performance.now() });
      wake();
    };
    tools.current = {
      ping: (x, y) => ping(x / pitch.x, y / pitch.y),
      hover: (x, y) => {
        mouse = { x: x / pitch.x - 0.5, y: y / pitch.y - 0.5 };
        wake();
      },
      // Spread out, but the same every time.
      random: (seed) => ping(((seed * 0.618034) % 1) * cols, ((seed * 0.754878) % 1) * rows),
    };
    const size = new ResizeObserver(() => {
      const [w, h] = [el.clientWidth, el.clientHeight];
      const sharp = devicePixelRatio || 1;
      el.width = w * sharp;
      el.height = h * sharp;
      ctx.setTransform(sharp, 0, 0, sharp, 0, 0);
      // The space between cells gives a little, so the field starts and ends exactly at the edges.
      cols = Math.max(1, Math.floor((w + SPACE) / (CELL + SPACE)));
      rows = Math.max(1, Math.floor((h + SPACE) / (CELL + SPACE)));
      pitch = { x: (w + SPACE) / cols, y: (h + SPACE) / rows };
      heat = new Float32Array(cols * rows);
      waves = [];
      cancelAnimationFrame(frame);
      frame = 0;
      wake();
    });
    size.observe(el);
    // The theme is a class on <html>, and a canvas does not notice.
    const theme = new MutationObserver(wake);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      theme.disconnect();
    };
  }, [s]);

  useEffect(() => {
    if (beat) tools.current?.random(beat);
  }, [beat]);

  const spot = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };
  return <canvas ref={canvas} role="img" aria-label={label} onPointerMove={(e) => tools.current?.hover(...spot(e))} onPointerLeave={() => tools.current?.hover(-999, -999)} onPointerDown={(e) => tools.current?.ping(...spot(e))} style={{ height }} className={cn("block w-full", className)} />;
}
