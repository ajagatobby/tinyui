import { Badge, TopBar } from "@tinyui/react";
import { Table2 } from "lucide-react";
import type { Metadata } from "next";
import { CopyPrompt } from "@/components/copy-prompt";
import { Stores } from "@/components/stores";

export const metadata: Metadata = { title: "List page", description: "A list to search, filter and pick from, with a menu on every row. The data is made up." };

export default function Page() {
  return (
    <>
      <TopBar icon={Table2} parent="Blocks" title="List page" badge={<Badge>Sample data</Badge>}><CopyPrompt name="List page" path="/examples/stores" /></TopBar>
      <Stores />
    </>
  );
}
