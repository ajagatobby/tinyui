import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ANIMATIONS, COLOURS, CORNERS, CURVES, LAYERS, SHADOWS, TYPE } from "./tokens";

const PLACES = { color: ["colour", COLOURS.flatMap((g) => g.rows)], radius: ["corners", CORNERS], shadow: ["shadows", SHADOWS], ease: ["motion", CURVES], animate: ["motion", ANIMATIONS], "z-index": ["layers", LAYERS], type: ["type", TYPE.flatMap((g) => g.rows)] } as const;

/** Stops the build when a token in the package is missing from its page. */
export function checkComplete() {
  const css = ["tokens.css", "parts.css", "typography.css"].map((f) => readFileSync(join(process.cwd(), "../../packages/react/src", f), "utf8")).join("\n");
  const missing = Object.entries(PLACES).flatMap(([kind, [page, rows]]) => {
    const names = new Set([...css.matchAll(kind === "type" ? /@utility type-([\w-]+)/g : new RegExp(`^\\s*--${kind}-([\\w-]+):`, "gm"))].map((m) => m[1]));
    const shown = new Set(rows.map((r) => r.name.replace(/^[a-z]+-/, "")));
    return [...names].filter((n) => !shown.has(n)).map((n) => `${kind}-${n} on /foundations/${page}`);
  });
  if (missing.length) throw new Error(`Add to components/foundations/tokens.ts: ${missing.join(", ")}`);
}
