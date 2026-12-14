import { Details, Score } from "@tinyui/react";

export function Basic() {
  return (
    <div className="w-full max-w-sm">
      <Details items={[{ label: "Health", value: <Score value={78} /> }, { label: "Plan", value: "Scale" }, { label: "Store ID", value: <span className="type-code">org_8f31c2</span> }, { label: "Joined", value: "12 Dec 2026" }]} />
    </div>
  );
}
