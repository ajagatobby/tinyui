"use client";

import { Button, StepBar } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [step, setStep] = useState(1);
  return (
    <div className="grid justify-items-center gap-5">
      <StepBar step={step} total={4} />
      <div className="flex gap-1.5">
        <Button disabled={step === 1} onClick={() => setStep(step - 1)}>Back</Button>
        <Button variant="primary" disabled={step === 4} onClick={() => setStep(step + 1)}>Continue</Button>
      </div>
    </div>
  );
}
