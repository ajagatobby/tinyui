import type { Metadata } from "next";
import { SignIn } from "@/components/sign-in";

export const metadata: Metadata = { title: "Sign-in", description: "Sign in with a code from an email, or with a password. Nothing is sent." };

export default function Page() {
  return <main><SignIn /></main>;
}
