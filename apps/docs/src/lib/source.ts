import { readFileSync } from "node:fs";
import { join } from "node:path";
import { codeToHtml } from "shiki";
import ts from "typescript";

/** The real source of one demo: its function, with the data, the types and the imports it uses, so it runs where it is
 * pasted. Read at build time, so the code on the page is always the code that is running. */
export function demoSource(slug: string, fn: string) {
  const file = ts.createSourceFile(`${slug}.tsx`, readFileSync(join(process.cwd(), "src/demos", `${slug}.tsx`), "utf8"), ts.ScriptTarget.Latest, true);
  const parts = file.statements.flatMap((node): { node: ts.Statement; names: string[] }[] => {
    if (ts.isVariableStatement(node)) return [{ node, names: node.declarationList.declarations.flatMap((d) => (ts.isIdentifier(d.name) ? d.name.text : d.name.elements.flatMap((e) => (ts.isBindingElement(e) ? e.name.getText() : [])))) }];
    if ((ts.isFunctionDeclaration(node) || ts.isTypeAliasDeclaration(node)) && node.name) return [{ node, names: [node.name.text] }];
    return [];
  });
  const names = new Set<string>(); // every word in the code we keep
  const kept = new Set<ts.Node>();
  const keep = (node: ts.Node) => {
    if (kept.has(node)) return;
    kept.add(node);
    const look = (n: ts.Node) => {
      if (ts.isIdentifier(n)) names.add(n.text);
      n.forEachChild(look);
    };
    look(node);
    for (const p of parts) if (p.names.some((n) => names.has(n))) keep(p.node);
  };
  const demo = parts.find((p) => ts.isFunctionDeclaration(p.node) && p.names[0] === fn);
  if (!demo) throw new Error(`No demo ${fn} in src/demos/${slug}.tsx`);
  keep(demo.node);
  const imports = file.statements.filter(ts.isImportDeclaration).flatMap((node) => {
    const from = node.moduleSpecifier.getText().replace("./", "@/demos/");
    const whole = node.importClause?.name?.text;
    const list = node.importClause?.namedBindings;
    if (!list || !ts.isNamedImports(list)) return whole && names.has(whole) ? [`import ${whole} from ${from};`] : [];
    const used = list.elements.filter((e) => names.has(e.name.text)).map((e) => e.getText());
    return used.length ? [`import { ${used.join(", ")} } from ${from};`] : [];
  });
  const rest = parts.filter((p) => kept.has(p.node) && p !== demo).map((p) => p.node.getText());
  // Something that remembers or listens has to be a client component, also in the app this is pasted into.
  const client = file.text.startsWith('"use client"') && '"use client";';
  return [client, imports.join("\n"), rest.join("\n"), demo.node.getText()].filter(Boolean).join("\n\n");
}

export const highlight = (code: string, lang = "tsx") => codeToHtml(code, { lang, themes: { light: "github-light-default", dark: "github-dark-default" }, defaultColor: false });
