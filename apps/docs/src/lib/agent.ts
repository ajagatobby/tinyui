import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";
import { demoSource } from "@/lib/source";
import { REPO, SITE } from "@/lib/site";
import { DOCS, type Doc } from "@/registry";

/* The docs as plain text, for agents: /llms.txt, /llms-full.txt and a .md beside every page. Made at build time from the
 * same files as the pages, so the types and the code cannot fall behind. */

const PACKAGE = join(process.cwd(), "../../packages/react");

/** Every function and type of the package, as it is written but without its body. */
function readTypes() {
  const found = new Map<string, { text: string; isType: boolean; from: string }>();
  for (const name of readdirSync(join(PACKAGE, "src"), { recursive: true, encoding: "utf8" }).filter((f) => /\.tsx?$/.test(f) && !f.endsWith("index.ts"))) {
    const file = ts.createSourceFile(name, readFileSync(join(PACKAGE, "src", name), "utf8"), ts.ScriptTarget.Latest, true);
    const from = name.startsWith("charts") ? "tinyui-react/charts" : "tinyui-react";
    for (const node of file.statements) {
      if (ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node)) {
        if (!found.has(node.name.text)) found.set(node.name.text, { isType: true, from, text: node.getText().replace(/^export /, "") });
      } else if (ts.isFunctionDeclaration(node) && node.name && node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) {
        const generics = node.typeParameters ? `<${node.typeParameters.map((t) => t.getText()).join(", ")}>` : "";
        // The defaults sit in the pattern and the types after it. Both are useful, so both stay.
        found.set(node.name.text, { isType: false, from, text: `function ${node.name.text}${generics}(${node.parameters.map((p) => p.getText()).join(", ")})` });
      }
    }
  }
  return found;
}
let types: ReturnType<typeof readTypes> | undefined;

/** The signatures of these names, with every type of ours that they mention. */
function signatures(names: string[]) {
  types ??= readTypes();
  const all = types;
  const out = new Set<string>();
  const add = (name: string) => {
    const it = all.get(name);
    if (!it || out.has(name)) return;
    out.add(name);
    for (const [word] of it.text.matchAll(/\b[A-Z]\w+/g)) if (all.get(word)?.isType) add(word);
  };
  names.forEach(add);
  return [...out].map((name) => all.get(name)!.text).join("\n\n");
}

const pascal = (slug: string) => slug.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join("");
const fence = (code: string, lang = "tsx") => `\`\`\`${lang}\n${code.trim()}\n\`\`\``;

export function componentText(doc: Doc, level = 1) {
  const h = "#".repeat(level);
  const sources = doc.examples.map((e) => ({ ...e, code: demoSource(doc.slug, e.Demo[0]) }));
  types ??= readTypes();
  const used = [...new Set(sources.flatMap((s) => [...s.code.matchAll(/^import \{([^}]+)\} from "tinyui-react[^"]*";$/gm)].flatMap(([, names]) => names.split(",").map((n) => n.trim().replace(/^type /, "").split(" as ")[0]))))];
  // A page is about the component it is named after. Where there is none, like "Loading", it is about all it uses.
  const own = types.has(pascal(doc.slug)) ? [pascal(doc.slug), ...used.filter((n) => n.startsWith(pascal(doc.slug)))] : used.filter((n) => n !== "Button");
  const api = signatures(own);
  return [
    `${h} ${doc.name}`,
    doc.summary,
    `Page: ${SITE}/${doc.slug}`,
    doc.rules && `${h}# Rules\n\n${doc.rules.map((r) => `- ${r}`).join("\n")}`,
    api && `${h}# Types\n\n${fence(api, "ts")}`,
    sources.some((s) => s.code.includes("@/demos/sample")) && `${h}# The sample data in the examples\n\n${fence(readFileSync(join(process.cwd(), "src/demos/sample.ts"), "utf8"), "ts")}`,
    ...sources.map((s) => `${h}# Example: ${s.title}\n\n${s.note ? `${s.note}\n\n` : ""}${fence(s.code)}`),
  ].filter(Boolean).join("\n\n");
}

/** Whole screens to start from. `file` is in src/components. */
export const BLOCKS: { slug: string; name: string; file: string; summary: string; note?: string }[] = [
  { slug: "chat", name: "Chat", file: "chat", summary: "A chat with an assistant: past chats, answers that write themselves and can be stopped, and working components inside an answer." },
  { slug: "sign-in", name: "Sign-in", file: "sign-in", summary: "An email with a code, or a password, with every error.", note: "The picture beside it is `/art.svg` on this site. Use your own." },
  { slug: "settings", name: "Settings", file: "settings", summary: "Profile with unsaved changes, notifications, team with invitations, plan with invoices, and security." },
  { slug: "pricing", name: "Pricing", file: "pricing", summary: "Plans, a slider that finds the one that fits, a table to compare them, and questions." },
  { slug: "workspace", name: "Workspace", file: "workspace", summary: "A whole app screen: icon rail, sidebar, tabs, a table with a filter, and charts." },
  { slug: "stores", name: "List page", file: "stores", summary: "A list to search, filter and pick from, with a menu on every row." },
  { slug: "onboarding", name: "Onboarding", file: "store-setup", summary: "A setup in three steps, with the app filling in beside it." },
  { slug: "overview", name: "Dashboard", file: "overview", summary: "Headline numbers, charts and a period to pick." },
];

export function blockText({ slug, name, file, summary, note }: (typeof BLOCKS)[number], level = 1) {
  const h = "#".repeat(level);
  const files = new Map<string, string>();
  const add = (path: string) => {
    if (files.has(path)) return;
    const full = join(process.cwd(), "src", path);
    const code = readFileSync(existsSync(`${full}.tsx`) ? `${full}.tsx` : `${full}.ts`, "utf8");
    files.set(path, code);
    for (const [, next] of code.matchAll(/from "@\/([^"]+)"/g)) add(next);
  };
  add(`components/${file}`);
  return [`${h} ${name}`, summary, `Page: ${SITE}/examples/${slug}`, `Copy these files and keep the \`@/\` paths, or change them to yours. The data is made up: put yours in its place.${note ? ` ${note}` : ""}`, ...[...files].map(([path, code]) => `${h}# ${path}\n\n${fence(code)}`)].join("\n\n");
}

/** "Which component" of DESIGN.md, the one list that says what to use when. */
const choosing = () => {
  const text = readFileSync(join(PACKAGE, "DESIGN.md"), "utf8");
  const start = text.indexOf("## Which component");
  if (start < 0) throw new Error("DESIGN.md has no \"Which component\" any more");
  return text.slice(start, text.indexOf("\n## ", start + 5)).trim();
};

const intro = () => `# tinyui

> Open source premium UI components and blocks for AI agents to build with. ${DOCS.length} React components, from forms, tables and dialogs to calendars, boards, onboarding and charts. React 19 and Tailwind 4, light and dark, three sizes, keyboard and reduced motion built in. MIT.

## Install

1. \`npm install tinyui-react lucide-react\` (the icons in the examples and blocks come from lucide-react)
2. In the main CSS file, after Tailwind:

   \`\`\`css
   @import "tailwindcss";
   @import "tinyui-react/tokens.css";
   \`\`\`
3. Load Inter with its \`opsz\` axis as \`--font-inter\` and Geist Mono as \`--font-geist-mono\`, on \`<html>\`.
4. Put one \`<UIProvider>\` from \`tinyui-react\` around the app.
5. Charts come from \`tinyui-react/charts\`, everything else from \`tinyui-react\`.

## Rules

- Look for a component here before you write one. Read its page first: it has the rules, the types and working code.
- Use the colour classes of the tokens (\`bg-raised\`, \`border-line\`, \`text-ink\`, \`text-ink-3\`), not hex values. They have a dark version.
- Use the text classes (\`type-page\`, \`type-title\`, \`type-control\`, \`type-text\`, \`type-small\`), not your own sizes.
- Dark mode is the \`dark\` class on \`<html>\`. More room is \`data-density="comfortable"\` or \`"roomy"\` on \`<html>\`, or \`<Density>\` around a part.
- Split things with hairlines (\`border-line\`). Shadows are for what floats. Colour is for what means something.
- Wrap every field in \`Field\`, so it has a label.`;

export const shortText = () =>
  [
    intro(),
    choosing(),
    "## Blocks\n\nWhole screens to start from.\n\n" + BLOCKS.map((b) => `- [${b.name}](${SITE}/examples/${b.slug}.md): ${b.summary}`).join("\n"),
    ...[...new Set(DOCS.map((d) => d.group))].map((g) => `## ${g}\n\n` + DOCS.filter((d) => d.group === g).map((d) => `- [${d.name}](${SITE}/${d.slug}.md): ${d.summary}`).join("\n")),
    `## More\n\n- [Everything in one file](${SITE}/llms-full.txt)\n- [Source](${REPO})`,
  ].join("\n\n") + "\n";

export const fullText = () => [intro(), choosing(), "# Blocks", ...BLOCKS.map((b) => blockText(b, 2)), "# Components", ...DOCS.map((d) => componentText(d, 2))].join("\n\n") + "\n";

export const plain = (text: string, type = "text/plain") => new Response(text, { headers: { "Content-Type": `${type}; charset=utf-8` } });
