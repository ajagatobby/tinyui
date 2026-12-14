"use client";

import { TYPE } from "./tokens";
import { Group, Row, Rows, Rules, WithDensity } from "./parts";

const px = (v: string) => Math.round(parseFloat(v) * 10) / 10;
const WEIGHT: Record<string, string> = { 400: "regular", 500: "medium", 600: "semibold" };

/** Size, line height and weight, as the browser draws it. */
function read(el: HTMLElement) {
  const s = getComputedStyle(el);
  const font = s.fontVariationSettings.includes("32") ? "Inter Display" : /mono/i.test(s.fontFamily.split(",")[0]) ? "Geist Mono" : "Inter";
  return `${px(s.fontSize)}/${px(s.lineHeight)} ${WEIGHT[s.fontWeight] ?? s.fontWeight}\n${font}`;
}

export const TypePage = () => (
  <>
    <WithDensity>
      {TYPE.map((g) => (
        <Group key={g.title} title={g.title} note={g.note}>
          <Rows>{g.rows.map((t) => <Row key={t.name} {...t} read={read} column="above" example={<span className={`${t.name} min-w-0 whitespace-pre-wrap text-ink-strong`}>{t.sample}</span>} />)}</Rows>
        </Group>
      ))}
    </WithDensity>
    <Group title="Rules">
      <Rules
        items={[
          "Sentence case everywhere. No capitals for labels.",
          "Numbers that stand under each other use tabular-nums, so they line up.",
          "Inter Display is Inter at its largest optical size. It is only for titles and figures.",
          "On a touch screen the text in fields is 16px, so a phone does not zoom in on them.",
        ]}
      />
    </Group>
  </>
);
