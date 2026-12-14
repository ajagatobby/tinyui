"use client";

import { DatePicker, DateRangePicker, type DateRange } from "@tinyui/react";
import { useState } from "react";

export function Single() {
  const [date, setDate] = useState<Date>();
  return <DatePicker label="Start date" value={date} onChange={setDate} />;
}

export function Range() {
  const back = (days: number) => () => ({ from: new Date(Date.now() - (days - 1) * 864e5), to: new Date() });
  const [range, setRange] = useState<DateRange>();
  return <DateRangePicker label="Period" value={range} onChange={setRange} presets={[{ label: "Today", range: back(1) }, { label: "Last 7 days", range: back(7) }, { label: "Last 30 days", range: back(30) }, { label: "Last 90 days", range: back(90) }]} />;
}
