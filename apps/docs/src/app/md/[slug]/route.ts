import { componentText, plain } from "@/lib/agent";
import { DOCS } from "@/registry";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => DOCS.map(({ slug }) => ({ slug }));

/** /button.md. next.config.ts sends it here. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = DOCS.find((d) => d.slug === slug);
  return doc ? plain(componentText(doc), "text/markdown") : new Response("Not found", { status: 404 });
}
