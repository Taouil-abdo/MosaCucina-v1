import { useEffect } from "react";

// The site's language, shared by the top bar and every page component.
// Each one keeps its own `lang` state; this keeps them in step: the choice is
// stored in localStorage (so the next page opens in it) and announced with an
// event (so everything on the current page switches at once).

export type Lang = "fr" | "en";

export const LANG_KEY = "mosa-lang";
export const LANG_EVENT = "mosa-lang-change";

/** The stored language, or `fallback` (also on the server, where there is no storage). */
export function readLang(fallback: Lang): Lang {
  if (typeof window === "undefined") return fallback;
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    return saved === "fr" || saved === "en" ? saved : fallback;
  } catch {
    return fallback;
  }
}

/** Store the language and tell everything on the page. */
export function setSiteLang(l: Lang): void {
  try {
    window.localStorage.setItem(LANG_KEY, l);
  } catch {}
  window.dispatchEvent(new CustomEvent<Lang>(LANG_EVENT, { detail: l }));
}

/** Call `setLang` whenever the site language changes. */
export function useSiteLang(setLang: (l: Lang) => void): void {
  useEffect(() => {
    const on = (e: Event) => {
      const l = (e as CustomEvent<Lang>).detail;
      if (l === "fr" || l === "en") setLang(l);
    };
    window.addEventListener(LANG_EVENT, on);
    return () => window.removeEventListener(LANG_EVENT, on);
  }, [setLang]);
}
