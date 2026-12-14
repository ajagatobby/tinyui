import type { Metadata } from "next";
import { Chat } from "@/components/chat";

export const metadata: Metadata = { title: "Chat", description: "A chat with an assistant that answers with words and working components. The answers are made up." };

export default function Page() {
  return <Chat />;
}
