import { BLOCKS, blockText, plain } from "@/lib/agent";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => BLOCKS.map(({ slug }) => ({ slug }));

/** /examples/workspace.md. next.config.ts sends it here. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const block = BLOCKS.find((b) => b.slug === slug);
  return block ? plain(blockText(block), "text/markdown") : new Response("Not found", { status: 404 });
}
