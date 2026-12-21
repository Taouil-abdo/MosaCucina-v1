import type { ReactNode } from "react";
import { MosaSiteFooter } from "@/components/mosa/client";
import s from "./SiteShell.module.css";

// The frame of the pages that start with plain content (Support, legal pages,
// Mon espace, 404, 502): it leaves room for the site's fixed top bar (rendered
// once in app/layout.tsx), then the page, then the footer.
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className={s.shell}>
      <div className={s.content}>{children}</div>
      <MosaSiteFooter />
    </div>
  );
}
