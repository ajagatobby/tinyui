import { buttonClass, Density, ScrollArea, TopBar } from "tinyui-react";
import { PanelsTopLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Chat } from "@/components/chat";
import { CopyPrompt } from "@/components/copy-prompt";
import { Overview } from "@/components/overview";
import { Pricing } from "@/components/pricing";
import { Settings } from "@/components/settings";
import { SignIn } from "@/components/sign-in";
import { StoreSetup } from "@/components/store-setup";
import { Stores } from "@/components/stores";
import { Workspace } from "@/components/workspace";
import { BLOCKS } from "@/lib/agent";

export const metadata: Metadata = { title: "All blocks", description: "Whole screens to start from: chat, sign-in, settings, pricing and more. Open one to try it, or copy it for your agent." };

const SHOW: Record<string, ReactNode> = {
  chat: <Chat />,
  "sign-in": <SignIn />,
  settings: <Settings />,
  pricing: <Pricing />,
  workspace: <Workspace embedded />,
  stores: <div className="flex flex-col"><Stores /></div>,
  onboarding: <StoreSetup />,
  overview: <div className="flex flex-col"><Overview /></div>,
};

/** Every block as it is, only smaller. Nothing in the small ones works: click to open the real one. */
export default function Page() {
  return (
    <>
      <TopBar icon={PanelsTopLeft} title="All blocks" />
      <ScrollArea className="flex-1">
        <ul className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-x-6 gap-y-10 px-4 py-8 md:px-8 md:py-10 lg:grid-cols-2">
          {BLOCKS.map((b) => (
            <li key={b.slug} className="min-w-0">
              {/* The link lies over the picture instead of around it: a block has links of its own. */}
              <div className="relative rounded-panel border border-line-strong transition-colors hover:border-ink-4">
                {/* contain: what is fixed to the window in there stays in its picture. */}
                <div inert className="h-[660px] overflow-hidden rounded-[24px] bg-raised contain-strict [zoom:0.5] [&>div]:h-full"><Density value="compact" className="[&>div]:h-full! [&>div]:min-h-0!">{SHOW[b.slug]}</Density></div>
                <Link href={`/examples/${b.slug}`} tabIndex={-1} aria-hidden className="absolute inset-0 rounded-panel" />
              </div>
              <div className="mt-4 flex items-start justify-between gap-x-6 gap-y-4 max-sm:flex-col">
                <div>
                  <h2 className="type-title text-ink-strong">{b.name}</h2>
                  <p className="mt-1 max-w-[52ch] type-text text-ink-2">{b.summary}</p>
                </div>
                <span className="flex shrink-0 gap-2"><Link href={`/examples/${b.slug}`} className={buttonClass("outline")}>Open</Link><CopyPrompt name={`the ${b.name} block`} path={`/examples/${b.slug}`} /></span>
              </div>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </>
  );
}
