"use client";

import { Pagination } from "@tinyui/react";
import { useState } from "react";

export function Basic() {
  const [page, setPage] = useState(4);
  return <div className="w-full max-w-lg"><Pagination page={page} pages={49} onChange={setPage} summary={`${(page - 1) * 25 + 1} to ${Math.min(page * 25, 1204)} of 1,204`} /></div>;
}
