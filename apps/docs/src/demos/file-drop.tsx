"use client";

import { FileDrop, Progress } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [file, setFile] = useState<File | null>(null);
  return (
    <div className="grid w-full max-w-sm gap-4">
      <FileDrop onFiles={([f]) => setFile(f)} accept=".csv" title="Drop a CSV here or choose one" hint="Up to 10 MB" />
      {file && <Progress label={file.name} value={file.size} max={file.size} detail={`${Math.ceil(file.size / 1024)} KB`} tone="good" />}
    </div>
  );
}
