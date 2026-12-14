import { Badge, ScrollArea, TopBar } from "@tinyui/react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CopyPrompt } from "@/components/copy-prompt";
import { ExampleBox } from "@/components/example-box";
import { demoSource, highlight } from "@/lib/source";
import { DOCS } from "@/registry";

export const dynamicParams = false;
export const generateStaticParams = () => DOCS.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return DOCS.find((d) => d.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = await find(params);
  return { title: doc?.name, description: doc?.summary, alternates: { types: { "text/markdown": `/${doc?.slug}.md` } } };
}

export default async function Page({ params }: Props) {
  const doc = await find(params);
  if (!doc) notFound();
  const examples = await Promise.all(
    doc.examples.map(async (e) => {
      const source = demoSource(doc.slug, e.Demo[0]);
      return { ...e, source, html: await highlight(source) };
    }),
  );
  return (
    <>
      <TopBar parent={doc.group} title={doc.name} badge={doc.isNew && <Badge tone="fair">New</Badge>}><CopyPrompt name={doc.name} path={`/${doc.slug}`} /></TopBar>
      <ScrollArea className="flex-1">
        <div className="mx-auto w-full max-w-4xl px-4 py-8 md:px-8 md:py-10">
          <p className="max-w-2xl text-[15px] leading-6 text-ink">{doc.summary}</p>
          {doc.rules && (
            <ul className="mt-3 grid max-w-2xl list-disc gap-1 pl-4 type-text text-ink-2 marker:text-ink-4">
              {doc.rules.map((r) => <li key={r}>{r}</li>)}
            </ul>
          )}
          <div className="mt-10 grid grid-cols-1 gap-10">
            {examples.map(({ title, note, flush, source, html, Demo: [name, Demo] }) => (
              <ExampleBox key={name} id={name} title={title} note={note} flush={flush} source={source} html={html}><Demo /></ExampleBox>
            ))}
          </div>
        </div>
      </ScrollArea>
    </>
  );
}
