"use client";

import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { cn } from "./cn.ts";
import { Input } from "./fields.tsx";

type Hsv = { h: number; s: number; v: number }; // h 0 to 360, the others 0 to 1

const HEX = /^#?([\da-f]{3}|[\da-f]{6})$/i;
const clean = (text: string) => {
  const found = HEX.exec(text.trim())?.[1].toLowerCase();
  return found && `#${found.length === 3 ? [...found].map((c) => c + c).join("") : found}`;
};
function toHsv(hex: string): Hsv {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  const h = d === 0 ? 0 : max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s: max ? d / max : 0, v: max };
}
function toHex({ h, s, v }: Hsv) {
  const one = (n: number) => {
    const k = (n + h / 60) % 6;
    return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255).toString(16).padStart(2, "0");
  };
  return `#${one(5)}${one(3)}${one(1)}`;
}

const THUMB = "pointer-events-none absolute size-4 -translate-1/2 rounded-full border-2 border-white shadow-knob transition-[scale] duration-150 ease-ui group-active/track:scale-125";
const share = (n: number) => Math.min(1, Math.max(0, n));

/* ---------- Color picker ---------- by eye, by code, or from the colours you already use. `value` is "#1668d0". Put it
 * in a Popover when there is little room. */
export function ColorPicker({ value, onChange, label, presets = [], className }: { value: string; onChange: (value: string) => void; label: string; presets?: { name: string; value: string }[]; className?: string }) {
  // Kept beside the code: a grey has no hue and black has no colour at all, and dragging back out of them would
  // otherwise start at red.
  const [own, setOwn] = useState(() => toHsv(value));
  const at = toHex(own) === value.toLowerCase() ? own : toHsv(value);
  const [draft, setDraft] = useState<string | null>(null);
  const set = (next: Partial<Hsv>) => {
    const all = { ...at, ...next };
    setOwn(all);
    setDraft(null);
    onChange(toHex(all));
  };
  const commit = () => {
    const hex = draft && clean(draft);
    if (hex) onChange(hex);
    setDraft(null);
  };
  const drag = (move: (x: number, y: number) => void) => {
    const go = (e: PointerEvent<HTMLDivElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      move(share((e.clientX - r.left) / r.width), share((e.clientY - r.top) / r.height));
    };
    return {
      onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        go(e);
      },
      onPointerMove: (e: PointerEvent<HTMLDivElement>) => e.currentTarget.hasPointerCapture(e.pointerId) && go(e),
    };
  };
  const keys = (move: (x: number, y: number) => void) => (e: KeyboardEvent) => {
    const by = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
    if (!by) return;
    e.preventDefault();
    const far = e.shiftKey ? 10 : 1;
    move(by[0] * far, by[1] * far);
  };
  return (
    <div role="group" aria-label={label} className={cn("grid w-56 gap-3", className)}>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Shade"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(at.s * 100)}
        aria-valuetext={`${Math.round(at.s * 100)}% colour, ${Math.round(at.v * 100)}% light`}
        {...drag((x, y) => set({ s: x, v: 1 - y }))}
        onKeyDown={keys((x, y) => set({ s: share(at.s + x / 100), v: share(at.v + y / 100) }))}
        className="focus-ring group/track relative h-36 cursor-crosshair touch-none rounded-control"
        style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${at.h} 100% 50%)` }}
      >
        <span className={THUMB} style={{ left: `${at.s * 100}%`, top: `${(1 - at.v) * 100}%`, background: value }} />
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Hue"
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(at.h)}
        {...drag((x) => set({ h: x * 359.9 }))}
        onKeyDown={keys((x, y) => set({ h: Math.min(359.9, Math.max(0, at.h + (x || y) * 2)) }))}
        className="focus-ring group/track relative h-3 cursor-pointer touch-none rounded-full"
        style={{ background: "linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)" }}
      >
        <span className={cn(THUMB, "top-1/2")} style={{ left: `${(at.h / 360) * 100}%`, background: `hsl(${at.h} 100% 50%)` }} />
      </div>
      <Input
        aria-label="Colour code"
        spellCheck={false}
        value={draft ?? value}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => e.key === "Enter" && commit()}
        before={<span className="block size-4 rounded-mark" style={{ background: value }} />}
        className="type-code"
      />
      {presets.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button key={p.value} type="button" aria-label={p.name} aria-pressed={p.value === value} onClick={() => onChange(p.value)} style={{ background: p.value }} className="focus-ring size-5 rounded-full ring-offset-2 ring-offset-pop transition-[box-shadow,scale] duration-150 active:scale-90 aria-pressed:ring-2 aria-pressed:ring-ink-strong" />
          ))}
        </div>
      )}
    </div>
  );
}
