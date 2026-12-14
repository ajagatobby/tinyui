import { ScrollArea, TopBar } from "@tinyui/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { ColourPage } from "@/components/foundations/colour";
import { checkComplete } from "@/components/foundations/complete";
import { FocusPage } from "@/components/foundations/focus";
import { IconsPage } from "@/components/foundations/icons";
import { LayersPage } from "@/components/foundations/layers";
import { MotionPage } from "@/components/foundations/motion";
import { SpacingPage } from "@/components/foundations/spacing";
import { CornersPage, ShadowsPage } from "@/components/foundations/surface";
import { ThemeSwitch } from "@/components/foundations/theme-switch";
import { SUBJECTS } from "@/components/foundations/tokens";
import { TypePage } from "@/components/foundations/type";

const BODY: Record<string, ComponentType> = { colour: ColourPage, type: TypePage, spacing: SpacingPage, corners: CornersPage, shadows: ShadowsPage, motion: MotionPage, icons: IconsPage, focus: FocusPage, layers: LayersPage };

export const dynamicParams = false;
export const generateStaticParams = () => SUBJECTS.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return SUBJECTS.findIndex((s) => s.slug === slug);
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const subject = SUBJECTS[await find(props)];
  return { title: subject?.name, description: subject?.summary };
}

const step = "focus-ring flex items-center gap-1.5 rounded-control px-2 py-1.5 type-control text-ink-3 transition-colors hover:text-ink";

export default async function Page(props: Props) {
  checkComplete();
  const at = await find(props);
  const subject = SUBJECTS[at];
  if (!subject) notFound();
  const Body = BODY[subject.slug];
  const [back, next] = [SUBJECTS[at - 1], SUBJECTS[at + 1]];
  return (
    <>
      <TopBar icon={subject.icon} parent={<Link href="/foundations">Foundations</Link>} title={subject.name}><ThemeSwitch /></TopBar>
      <ScrollArea className="flex-1">
        <div className="mx-auto w-full max-w-4xl px-4 py-8 md:px-8 md:py-10">
          <p className="max-w-2xl text-[15px] leading-6 text-ink">{subject.summary}</p>
          <div className="mt-8 grid grid-cols-1 gap-10"><Body /></div>
          <nav aria-label="Foundations, back and on" className="mt-12 -mx-2 flex justify-between">
            <Link href={back ? `/foundations/${back.slug}` : "/foundations"} className={step}><ArrowLeft aria-hidden className="size-3.5" strokeWidth={1.75} />{back?.name ?? "Foundations"}</Link>
            {next && <Link href={`/foundations/${next.slug}`} className={step}>{next.name}<ArrowRight aria-hidden className="size-3.5" strokeWidth={1.75} /></Link>}
          </nav>
        </div>
      </ScrollArea>
    </>
  );
}
