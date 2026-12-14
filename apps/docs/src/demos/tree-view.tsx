"use client";

import { TreeView, type TreeNode } from "@tinyui/react";
import { FileText, Folder, Image } from "lucide-react";
import { useState } from "react";

const NODES: TreeNode[] = [
  { id: "reports", label: "Reports", icon: Folder, trailing: 4, children: [
    { id: "2026", label: "2026", icon: Folder, trailing: 3, children: [{ id: "oct", label: "October", icon: FileText }, { id: "nov", label: "November", icon: FileText }, { id: "dec", label: "December", icon: FileText }] },
    { id: "2025", label: "2025", icon: Folder, trailing: 1, children: [{ id: "year", label: "Whole year", icon: FileText }] },
  ] },
  { id: "photos", label: "Product photos", icon: Folder, trailing: 2, children: [{ id: "winter", label: "Winter range", icon: Image }, { id: "store", label: "Store front", icon: Image }] },
  { id: "terms", label: "Terms of sale", icon: FileText },
];

export function Basic() {
  const [file, setFile] = useState("nov");
  return <div className="w-full max-w-64"><TreeView label="Files" nodes={NODES} value={file} onChange={setFile} defaultOpen={["reports", "2026"]} /></div>;
}
