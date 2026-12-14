import { Meter } from "@tinyui/react";

export function Basic() {
  return (
    <div className="grid w-full max-w-lg gap-8">
      <Meter label="Storage" unit="GB" max={100} parts={[{ name: "Photos", value: 38 }, { name: "Videos", value: 21 }, { name: "Backups", value: 9 }]} note="32 GB free" />
      <Meter label="Emails this month" max={20000} parts={[{ name: "Receipts", value: 11200, hue: 5 }, { name: "Campaigns", value: 7400, hue: 3 }]} note="Starts again on 1 January" />
    </div>
  );
}
