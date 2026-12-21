import type { ReactNode } from "react";
import s from "./InfoFrame.module.css";

// Wraps MosaInfoPages (Support and the legal pages) the way Framer does.
export default function InfoFrame({ children }: { children: ReactNode }) {
  return <div className={s.frame}>{children}</div>;
}
