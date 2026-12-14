import type { Metadata } from "next";
import { StoreSetup } from "@/components/store-setup";

export const metadata: Metadata = { title: "Onboarding", description: "A setup in three steps, with the app filling in beside it. Nothing is saved or sent." };

export default function Page() {
  return <main><StoreSetup /></main>;
}
