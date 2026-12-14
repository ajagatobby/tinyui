import { Button, EmptyState } from "@tinyui/react";
import { Inbox, Plus, SearchX } from "lucide-react";

export function FirstUse() {
  return <EmptyState icon={Inbox} title="No invoices yet" body="Invoices you send show up here." action={<Button variant="primary" icon={Plus}>New invoice</Button>} />;
}

export function NoResults() {
  return <EmptyState icon={SearchX} title="No stores match" body="Try another name or status." action={<Button>Clear filters</Button>} />;
}
