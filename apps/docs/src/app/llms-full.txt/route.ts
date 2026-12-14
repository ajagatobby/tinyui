import { fullText, plain } from "@/lib/agent";

export const dynamic = "force-static";
export const GET = () => plain(fullText());
