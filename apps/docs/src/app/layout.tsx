import { DensityScript, UIProvider } from "@tinyui/react";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Geist_Mono, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { DesignShell } from "@/components/design-shell";
import { DOCS } from "@/registry";
import "./globals.css";

// Inter needs its optical-size axis: at "opsz" 32 it is Inter Display.
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], display: "swap", variable: "--font-inter" });
const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-geist-mono" });

// Links to the share image need the full address. Vercel gives it at build time.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3010"),
  title: { default: "tinyui: React components for building applications", template: "%s | tinyui" },
  description: "React components for building applications: forms, tables, menus, dialogs, onboarding and charts. Every one live, with its code.",
  // No title or description here: each page's own are used. The picture is opengraph-image.png.
  openGraph: { type: "website", siteName: "tinyui" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  // Only plain text goes to the sidebar, not the demos.
  const nav = DOCS.map(({ slug, name, group, summary, isNew }) => ({ slug, name, group, summary, isNew }));
  return (
    // The theme and the density are set before first paint, so the server's version can differ.
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><DensityScript /></head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <UIProvider>
            <DesignShell nav={nav}>{children}</DesignShell>
          </UIProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
