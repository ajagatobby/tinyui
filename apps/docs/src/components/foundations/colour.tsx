"use client";

import { COLOURS, type Colour } from "./tokens";
import { colour, contrast } from "./measure";
import { Group, Row, Rows } from "./parts";

const key = (name: string) => name.replace(/^[a-z]+-/, "");

/** The value, and for text how well it reads on the surface where it does worst. */
function read({ name, on }: Colour) {
  const value = colour(key(name));
  if (!on) return value;
  const [worst, where] = on.map((s) => [contrast(value, colour(s)), s] as const).sort(([a], [b]) => a - b)[0];
  return `${value}\n${worst.toFixed(1)}:1 on ${where}${on.length > 1 ? ", its lowest" : worst < 4.5 ? ", for large words only" : ""}`;
}

function Swatch({ name, on }: Colour) {
  const value = `var(--color-${key(name)})`;
  const box = "size-9 rounded-control";
  if (on) return <span aria-hidden className={`${box} grid place-items-center border border-line type-title`} style={{ color: value, background: `var(--color-${on.length > 1 ? "raised" : on[0]})` }}>Aa</span>;
  if (name.startsWith("border")) return <span aria-hidden className={`${box} border-2 bg-raised`} style={{ borderColor: value }} />;
  return <span aria-hidden className={`${box} shadow-[inset_0_0_0_1px_var(--color-line-strong)]`} style={{ background: value }} />;
}

export const ColourPage = () => COLOURS.map((g) => (
  <Group key={g.title} title={g.title} note={g.note}>
    <Rows>{g.rows.map((c) => <Row key={c.name} name={c.name} use={c.use} read={() => read(c)} example={<Swatch {...c} />} />)}</Rows>
  </Group>
));
