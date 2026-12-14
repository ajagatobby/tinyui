import { Badge } from "@tinyui/react";
import Link from "next/link";
import { THUMBS } from "@/components/thumbs";
import type { Doc } from "@/registry";

/** One component in a box of a hairline grid: a small picture of it and its name. The whole box is the link. */
export function Tile({ doc: { slug, name, isNew, examples }, className = "" }: { doc: Doc; className?: string }) {
  const Thumb = THUMBS[slug];
  const [, Demo] = examples[0].Demo;
  return (
    <li className={`group/tile relative -mr-px flex flex-col border-r border-b border-line ${className}`}>
      {/* Only a picture here: the link covers it. */}
      <div inert className="flex min-h-0 flex-1 flex-col justify-center-safe overflow-hidden px-6 pt-5">
        {Thumb ? <div className="grid place-items-center"><Thumb /></div> : examples[0].flush ? <div className="[zoom:0.58] [&_section]:p-0 [&_section>header]:hidden">{<Demo />}</div> : <div className="flex flex-wrap items-center justify-center gap-2"><Demo /></div>}
      </div>
      <Link href={`/${slug}`} className="focus-ring flex h-11 items-center gap-2 px-4 type-control text-ink-3 transition-colors -outline-offset-2! group-hover/tile:text-ink after:absolute after:inset-0">{name}{isNew && <Badge tone="fair">New</Badge>}</Link>
    </li>
  );
}
