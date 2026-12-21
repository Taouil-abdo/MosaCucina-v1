import type { ReactNode } from "react";
import SiteShell from "@/components/site/SiteShell";

// Pages in this folder get the shared top bar and footer (Framer's "Site Layout").
// The folder name in brackets does not appear in the address.
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
