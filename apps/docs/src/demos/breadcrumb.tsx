"use client";

import { Breadcrumb } from "@tinyui/react";
import Link from "next/link";

export function Basic() {
  return <Breadcrumb as={Link} items={[{ label: "All components", href: "/components" }, { label: "Foundations", href: "/foundations" }, { label: "Colour" }]} />;
}
