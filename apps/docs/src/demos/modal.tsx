"use client";

import { Button, Field, Fields, Input, Modal, ModalClose, Select, Textarea, toast } from "@tinyui/react";
import { Plus } from "lucide-react";
import { useState } from "react";

export function Form() {
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState("growth");
  return (
    <Modal
      open={open}
      onOpenChange={setOpen}
      trigger={<Button variant="primary" icon={Plus}>Add store</Button>}
      title="Add a store"
      body="They get an email with a link to set up their store."
      footer={
        <>
          <ModalClose asChild><Button size="lg" variant="ghost">Cancel</Button></ModalClose>
          <Button size="lg" variant="primary" type="submit" form="add-store">Add store</Button>
        </>
      }
    >
      <form
        id="add-store"
        onSubmit={(e) => {
          e.preventDefault();
          setOpen(false);
          toast.success("Store added");
        }}
      >
        <Fields>
          <Field label="Store name">{(p) => <Input {...p} required placeholder="Northlane" />}</Field>
          <Field label="Owner's email">{(p) => <Input {...p} required type="email" placeholder="owner@store.com" />}</Field>
          <Field label="Plan">{(p) => <Select {...p} size="lg" label="Plan" value={plan} onChange={setPlan} options={[{ value: "starter", label: "Starter" }, { value: "growth", label: "Growth" }, { value: "scale", label: "Scale" }]} />}</Field>
          <Field label="Note" optional>{(p) => <Textarea {...p} />}</Field>
        </Fields>
      </form>
    </Modal>
  );
}

export function Sizes() {
  return (["sm", "md", "lg"] as const).map((size) => (
    <Modal key={size} size={size} trigger={<Button>{{ sm: "Small", md: "Medium", lg: "Large" }[size]}</Button>} title="Payout schedule" footer={<ModalClose asChild><Button size="lg" variant="primary">Done</Button></ModalClose>}>
      <p className="type-text text-ink-2">Payouts leave every Monday and arrive two to three working days later.</p>
    </Modal>
  ));
}

export function LongContent() {
  return (
    <Modal trigger={<Button>Open a long one</Button>} title="Payout history" footer={<ModalClose asChild><Button size="lg">Close</Button></ModalClose>}>
      <ul className="divide-y divide-line">
        {Array.from({ length: 24 }, (_, i) => (
          <li key={i} className="flex h-11 items-center justify-between type-control text-ink">Week {48 - i}<span className="tabular-nums text-ink-3">${(8400 + ((i * 737) % 2900)).toLocaleString("en-US")}</span></li>
        ))}
      </ul>
    </Modal>
  );
}
