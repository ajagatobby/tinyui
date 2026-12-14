import { ScrollArea, TopBar } from "@tinyui/react";
import { LayoutGrid } from "lucide-react";
import type { Metadata } from "next";
import { Tile } from "@/components/tile";
import { DOCS } from "@/registry";

export const metadata: Metadata = { title: "All components", description: "Every component, by group. Open one to try it and copy its code." };

/** How wide each box is on a 6-column grid, so the last row is always full: 4 becomes 2 by 2, 5 becomes 3 and 2,
 * 7 becomes 3, 2 and 2. Two columns on a tablet, where an odd last box takes the whole row. */
function span(i: number, n: number) {
  const tail = n % 3 === 0 ? 0 : n % 3 === 2 ? 2 : Math.min(n, 4);
  const tablet = n % 2 && i === n - 1 ? "sm:col-span-6" : "sm:col-span-3";
  return `${tablet} ${i < n - tail ? "xl:col-span-2" : tail === 1 ? "xl:col-span-6" : "xl:col-span-3"}`;
}

export default function Page() {
  const groups = [...new Set(DOCS.map((d) => d.group))];
  return (
    <>
      <TopBar icon={LayoutGrid} title="All components" />
      <ScrollArea className="flex-1">
        {groups.map((g) => (
          <section key={g} aria-labelledby={g}>
            <h2 id={g} className="sticky top-0 z-30 flex h-10 items-center justify-between border-b border-line bg-raised px-4 type-control text-ink">
              {g}
              <span className="tabular-nums text-ink-3">{DOCS.filter((d) => d.group === g).length}</span>
            </h2>
            <ul className="grid overflow-hidden sm:grid-cols-6">
              {DOCS.filter((d) => d.group === g).map((d, i, all) => <Tile key={d.slug} doc={d} className={`h-60 ${span(i, all.length)}`} />)}
            </ul>
          </section>
        ))}
      </ScrollArea>
    </>
  );
}
