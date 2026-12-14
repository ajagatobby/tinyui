import { buttonClass, CopyButton, ScrollArea, TopBar } from "@tinyui/react";
import { BookOpen } from "lucide-react";
import type { Metadata } from "next";
import { CopyPrompt } from "@/components/copy-prompt";
import { PROMPT } from "@/lib/site";
import { highlight } from "@/lib/source";

export const metadata: Metadata = { title: "Get started", description: "Give it to your AI agent, or add it to a React app yourself in five steps." };

const STEPS: { title: string; body: string; code: string; lang: "bash" | "css" | "tsx" }[] = [
  { title: "Install", body: "You need React 19 and Tailwind 4.", lang: "bash", code: "npm install @tinyui/react" },
  { title: "Add the styles", body: "In your main CSS file, after Tailwind. This brings the colours, the text styles and the classes the components use.", lang: "css", code: `@import "tailwindcss";\n@import "@tinyui/react/tokens.css";` },
  {
    title: "Load the fonts",
    body: "Inter for text and Geist Mono for codes. Inter needs its opsz axis: titles and big numbers use it. This is how it looks in Next.js.",
    lang: "tsx",
    code: `import { Geist_Mono, Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-inter" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });`,
  },
  {
    title: "Wrap your app",
    body: "UIProvider holds the toasts, the tooltip timing and the reduced motion setting.",
    lang: "tsx",
    code: `import { UIProvider } from "@tinyui/react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={\`\${inter.variable} \${mono.variable}\`}>
      <body>
        <UIProvider>{children}</UIProvider>
      </body>
    </html>
  );
}`,
  },
  {
    title: "Use a component",
    body: "Charts have their own import, so a page without charts does not load them.",
    lang: "tsx",
    code: `import { Button } from "@tinyui/react";
import { Stat } from "@tinyui/react/charts";

export default function Page() {
  return (
    <>
      <Stat label="Members" value="248" change={12} unit="" note="this month" />
      <Button variant="primary">Invite someone</Button>
    </>
  );
}`,
  },
];
const MORE: typeof STEPS = [
  { title: "Dark mode", body: "Put the dark class on <html>. next-themes does that for you, and remembers what people picked.", lang: "tsx", code: `<html className="dark">` },
  { title: "Your own colours", body: "Every colour is a CSS variable. Set the ones you want after the import, once for light and once for dark. The Foundations pages show them all.", lang: "css", code: `:root {\n  --color-accent: #7c3aed;\n  --color-solid: #7c3aed;\n}\n.dark {\n  --color-solid: #a78bfa;\n}` },
  { title: "More room", body: "Compact is the default. Comfortable and roomy make every size bigger at once, for the whole app or for one part of it.", lang: "tsx", code: `<html data-density="comfortable">\n\n<Density value="roomy">…</Density>` },
];

async function Step({ title, body, code, lang, n }: (typeof STEPS)[number] & { n?: number }) {
  const html = await highlight(code, lang);
  return (
    <li>
      <h2 className="type-title text-ink-strong">{n && <span className="mr-2 text-ink-3 tabular-nums">{n}</span>}{title}</h2>
      <p className="mt-1 max-w-2xl type-text text-ink-2">{body}</p>
      <div className="relative mt-3 overflow-hidden rounded-panel border border-line-strong bg-canvas">
        <CopyButton value={code} label={`Copy: ${title}`} className="absolute! top-2 right-2 z-10 mr-0! bg-canvas" />
        <ScrollArea tabIndex={0} role="region" aria-label={`${title} code`} view="focus-ring p-4 pr-12 font-mono text-[12px] leading-5 -outline-offset-2!" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </li>
  );
}

export default function Page() {
  return (
    <>
      <TopBar icon={BookOpen} title="Get started" />
      <ScrollArea className="flex-1">
        <div className="mx-auto w-full max-w-4xl px-4 py-8 md:px-8 md:py-10">
          <p className="max-w-2xl text-[15px] leading-6 text-ink">Paste this into your agent, like Claude Code, Cursor or Codex, and say what you want to build. It installs tinyui, picks the components and reads their rules and code.</p>
          <div className="mt-4 rounded-panel border border-line-strong p-5">
            <p className="max-w-2xl type-text text-ink">{PROMPT}</p>
            <div className="mt-4 flex flex-wrap gap-2"><CopyPrompt variant="primary" size="lg" /><a href="/llms.txt" className={buttonClass("soft", "lg")}>See what it reads</a></div>
          </div>
          <h2 className="mt-14 type-page text-ink-strong">Or do it yourself</h2>
          <ol className="mt-8 grid grid-cols-1 gap-10">{STEPS.map((s, i) => <Step key={s.title} {...s} n={i + 1} />)}</ol>
          <ul className="mt-10 grid grid-cols-1 gap-10 border-t border-line pt-10">{MORE.map((s) => <Step key={s.title} {...s} />)}</ul>
        </div>
      </ScrollArea>
    </>
  );
}
