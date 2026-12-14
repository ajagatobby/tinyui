"use client";

import { EventCalendar, toast, type CalendarEvent } from "@tinyui/react";

const EVENTS: CalendarEvent[] = [
  { id: "1", day: "2026-12-01", title: "Payday", hue: 5 },
  { id: "2", day: "2026-12-03", title: "Stock count", time: "08:00", hue: 1 },
  { id: "3", day: "2026-12-08", title: "Winter sale starts", hue: 3 },
  { id: "4", day: "2026-12-10", title: "Call with Petrichor", time: "14:30", hue: 1 },
  { id: "5", day: "2026-12-14", title: "Team lunch", time: "12:30", hue: 6 },
  { id: "6", day: "2026-12-14", title: "Plan January", time: "15:00", hue: 1 },
  { id: "7", day: "2026-12-17", title: "Photos", time: "09:00", hue: 2 },
  { id: "8", day: "2026-12-17", title: "Return labels live", time: "11:00", hue: 2 },
  { id: "9", day: "2026-12-17", title: "Payouts review", time: "13:00", hue: 5 },
  { id: "10", day: "2026-12-17", title: "Call with Halden", time: "16:00", hue: 1 },
  { id: "11", day: "2026-12-22", title: "Last day for delivery", hue: 3 },
  { id: "12", day: "2026-12-25", title: "Closed", hue: 4 },
  { id: "13", day: "2027-01-04", title: "Back to work", time: "09:00", hue: 1 },
];

export function Basic() {
  return <EventCalendar className="w-full" start="2026-12" today="2026-12-14" events={EVENTS} onPick={(e) => toast(e.title)} />;
}
