import type { Metadata } from "next";
import { Pricing } from "@/components/pricing";

export const metadata: Metadata = { title: "Pricing", description: "Plans, a slider that finds the one that fits, a table to compare and questions. The prices are made up." };

export default function Page() {
  return <Pricing />;
}
