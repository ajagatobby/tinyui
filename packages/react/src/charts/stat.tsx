import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../cn.ts";
import type { Hue, Tone } from "../data.tsx";
import { InfoTip } from "../overlays.tsx";
import { Sparkline } from "./lines.tsx";

/* ---------- Stat ---------- one number, how it changed, and its shape. Put a few in a PanelGrid.
 * `unit=""` is for counts: "+3 this week" instead of "3%". `help` says how the number is worked out.
 * `slot` is the colour of what it measures: the same measure has the same one on every page. `tone` is for a number
 * that is itself good or bad news, like things to check. */
const FIGURE: Record<Tone, string> = { neutral: "text-ink-strong", good: "text-good-ink", fair: "text-fair-ink", warn: "text-warn-ink", bad: "text-bad-ink" };

export function Stat({ label, value, icon: Icon, help, change, unit = "%", note, values, goodWhen = "up", slot, tone = "neutral" }: { label: string; value: string; icon?: LucideIcon; help?: string; change?: number; unit?: string; note?: ReactNode; values?: (number | null)[]; goodWhen?: "up" | "down"; slot?: Hue; tone?: Tone }) {
  const up = (change ?? 0) >= 0;
  const good = change === 0 || up === (goodWhen === "up");
  const Trend = up ? TrendingUp : TrendingDown;
  const sign = unit === "%" || !change ? "" : up ? "+" : "−";
  return (
    <div className="min-w-0 bg-raised p-4">
      <div className="flex items-center gap-1.5">
        {slot && <span aria-hidden className="size-2 shrink-0 rounded-[3px]" style={{ background: `var(--color-c${slot})` }} />}
        <p className="truncate type-control text-ink-3">{label}</p>
        {help && <InfoTip title={`About ${label.toLowerCase()}`} body={help} />}
        {Icon && <Icon aria-hidden className="ml-auto size-4 shrink-0 text-ink-3" strokeWidth={1.75} />}
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className={cn("mt-1.5 type-figure", FIGURE[tone])}>{value}</p>
          {(change !== undefined || note) && (
            <p className="mt-0.5 flex min-w-0 flex-wrap items-center gap-x-1.5 type-small whitespace-nowrap text-ink-3">
              {change !== undefined && <span className={cn("flex items-center gap-1", good ? "text-good-ink" : "text-bad-ink")}>
                <Trend aria-hidden className="size-3.5" strokeWidth={1.75} />
                {sign}{Math.abs(change)}{unit}<span className="sr-only">{up ? " up" : " down"}</span>
              </span>}
              {note && <span className="min-w-0 truncate">{note}</span>}
            </p>
          )}
        </div>
        {values && values.length > 3 && <div className="w-20 shrink-0 pt-3 max-sm:hidden"><Sparkline values={values} slot={slot} tone={change === undefined ? "neutral" : good ? "good" : "bad"} label={`${label} trend`} height={32} /></div>}
      </div>
    </div>
  );
}
