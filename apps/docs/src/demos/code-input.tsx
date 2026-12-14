"use client";

import { CodeInput } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [code, setCode] = useState("482");
  return <CodeInput value={code} onChange={setCode} />;
}

export function Wrong() {
  const [code, setCode] = useState("204913");
  return (
    <div className="grid justify-items-center gap-2">
      <CodeInput value={code} onChange={setCode} invalid={code.length === 6} />
      {code.length === 6 && <p className="type-text text-bad-ink">That code is wrong or expired.</p>}
    </div>
  );
}
