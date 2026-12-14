import type { Metadata } from "next";
import { Settings } from "@/components/settings";

export const metadata: Metadata = { title: "Settings", description: "Profile, notifications, team, plan and security, with a form that waits for Save. The data is made up." };

export default function Page() {
  return <Settings />;
}
