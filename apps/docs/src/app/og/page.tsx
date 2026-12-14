import type { Metadata } from "next";
import { OgBoard } from "@/components/og-board";

export const metadata: Metadata = { title: "Share image", robots: { index: false } };

/** Where the share image is drawn, at exactly 1200 by 630. Not in the sidebar. See "Share image" in DESIGN.md. */
export default function Page() {
  return <OgBoard />;
}
