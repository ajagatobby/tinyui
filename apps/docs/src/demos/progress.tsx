import { Progress } from "@tinyui/react";

export function Basic() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <Progress label="Orders this month" value={640} max={1000} detail="640 of 1,000" />
      <Progress label="Storage" value={94} detail="94%" tone="bad" />
      <Progress label="Importing products" />
    </div>
  );
}
