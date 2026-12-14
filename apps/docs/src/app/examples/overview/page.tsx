import { Overview } from "@/components/overview";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard", description: "A dashboard made with the components: headline numbers, charts and a period to pick. The data is made up." };

export default function Page() {
  return <Overview />;
}
