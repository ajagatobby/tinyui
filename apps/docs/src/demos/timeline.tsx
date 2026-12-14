import { Timeline } from "@tinyui/react";
import { CreditCard, RotateCcw, Store, TriangleAlert } from "lucide-react";

export function Basic() {
  return (
    <div className="w-full max-w-md">
      <Timeline
        items={[
          { id: "1", icon: CreditCard, tone: "good", title: "Payment received", time: "2h ago", body: "$1,240 from 14 orders" },
          { id: "2", icon: RotateCcw, title: "Refund sent", time: "5h ago", body: "$86 to a customer in Oslo" },
          { id: "3", icon: TriangleAlert, tone: "warn", title: "Card about to expire", time: "Yesterday" },
          { id: "4", icon: Store, title: "Store connected", time: "12 Nov" },
        ]}
      />
    </div>
  );
}
