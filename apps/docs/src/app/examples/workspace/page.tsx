import type { Metadata } from "next";
import { Workspace } from "@/components/workspace";

export const metadata: Metadata = { title: "Workspace", description: "A whole app screen: icon rail, sidebar, tabs, a table with a filter, and charts. The data is made up." };

export default function Page() {
  return <Workspace />;
}
