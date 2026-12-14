"use client";

import { SplitButton, toast } from "@tinyui/react";
import { CalendarClock, Download, FileText, Send } from "lucide-react";

export function Basic() {
  return (
    <>
      <SplitButton variant="primary" icon={Send} onClick={() => toast("Sent")} more="Other ways to send" items={[{ label: "Send tomorrow morning", icon: CalendarClock, onSelect: () => toast("Goes out at 09:00") }, { label: "Save as a draft", icon: FileText, onSelect: () => toast("Draft saved") }]}>Send</SplitButton>
      <SplitButton icon={Download} onClick={() => toast("Saved as CSV")} more="Other formats" items={[{ label: "Excel" }, { label: "PDF" }]}>Export CSV</SplitButton>
    </>
  );
}
