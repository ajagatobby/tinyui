// What goes on npm: one .js and one .d.ts per file, so "use client" stays where it was, and the CSS as it is.
import { execFileSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";

process.chdir(import.meta.dirname);
rmSync("dist", { recursive: true, force: true });
execFileSync("pnpm", ["exec", "tsc", "-p", "tsconfig.build.json"], { stdio: "inherit" });
cpSync("src", "dist", { recursive: true, filter: (from) => !/\.tsx?$/.test(from) });
