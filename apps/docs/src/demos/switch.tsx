"use client";

import { SettingRow, Switch } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [paywall, setPaywall] = useState(true);
  const [summary, setSummary] = useState(false);
  return (
    <div className="w-full max-w-lg">
      <SettingRow title="Soft paywall" body="Limit what stores can do before they subscribe."><Switch aria-label="Soft paywall" checked={paywall} onCheckedChange={setPaywall} /></SettingRow>
      <SettingRow title="Weekly summary" body="Email the team every Monday."><Switch aria-label="Weekly summary" checked={summary} onCheckedChange={setSummary} /></SettingRow>
      <SettingRow title="Audit log" body="Always on."><Switch aria-label="Audit log" checked disabled /></SettingRow>
    </div>
  );
}
