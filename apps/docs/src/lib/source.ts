import { readFileSync } from "node:fs";
import { join } from "node:path";
import { codeToHtml } from "shiki";

/** The real source of one demo: its function, plus only the imports it uses. Read at build time, so the code on
 * the page is always the code that is running. */
export function demoSource(slug: string, fn: string) {
  const file = readFileSync(join(process.cwd(), "src/demos", `${slug}.tsx`), "utf8");
  const start = file.indexOf(`export function ${fn}(`);
  if (start < 0) throw new Error(`No demo ${fn} in src/demos/${slug}.tsx`);
  const body = file.slice(start, file.indexOf("\n}", start) + 2);
  const uses = (name: string) => new RegExp(`\\b${name}\\b`).test(body);
  const imports = [...file.slice(0, file.indexOf("export function")).matchAll(/^import \{([^}]+)\} from "([^"]+)";$/gm)].flatMap(([, names, from]) => {
    const used = names.split(",").map((n) => n.trim()).filter((n) => n && uses(n.replace("type ", "").split(" as ").pop()!));
    return used.length ? [`import { ${used.join(", ")} } from "${from}";`] : [];
  });
  return `${imports.join("\n")}\n\n${body}`;
}

export const highlight = (code: string, lang = "tsx") => codeToHtml(code, { lang, themes: { light: "github-light-default", dark: "github-dark-default" }, defaultColor: false });
