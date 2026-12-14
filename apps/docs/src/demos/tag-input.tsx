"use client";

import { Field, TagInput } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [tags, setTags] = useState(["vip", "wholesale"]);
  return (
    <div className="w-full max-w-sm">
      <Field label="Customer tags" hint="Press Enter or type a comma to add one.">{(p) => <TagInput {...p} value={tags} onChange={setTags} placeholder="Add a tag" />}</Field>
    </div>
  );
}
