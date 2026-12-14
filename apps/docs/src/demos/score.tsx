import { Score } from "@tinyui/react";

export function Basic() {
  return <div className="grid gap-2.5 type-control">{[99, 78, 50, 18].map((v) => <Score key={v} value={v} />)}</div>;
}
