"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/lib/routes";
import { type Lang, readLang, setSiteLang, useSiteLang } from "@/lib/lang";
import s from "./SiteHeader.module.css";

const WHATSAPP =
  "https://wa.me/212662585897?text=Bonjour%20Mosa%20Cucina%2C%20je%20souhaite%20parler%20d'un%20projet.";
const MAIL = "bonjour@mosacucina.ma";

const T = {
  fr: {
    home: "Mosa Cucina, accueil",
    nav: "Navigation principale",
    lang: "Langue",
    menu: "Menu",
    close: "Fermer",
    menuTitle: "Navigation",
    start: "Démarrer un projet",
    bar: ["Services", "Réalisations", "Studio 3D", "À propos", "Contact"],
    more: ["Mon espace", "Support"],
  },
  en: {
    home: "Mosa Cucina, home",
    nav: "Main navigation",
    lang: "Language",
    menu: "Menu",
    close: "Close",
    menuTitle: "Navigation",
    start: "Start a project",
    bar: ["Services", "Work", "3D Studio", "About", "Contact"],
    more: ["My space", "Support"],
  },
} as const;

const BAR_URLS = [ROUTES.services, ROUTES.realisations, ROUTES.studio, ROUTES.about, ROUTES.contact];
const MORE_URLS = [ROUTES.space, ROUTES.support];

// The top bar of every page (the Services page's bar): wordmark, links, FR/EN,
// and a Menu button that opens the full-screen menu. Clear over the page at the
// top, frosted once the page scrolls. Pages that start with text leave room for
// it with `--site-bar-h`.
export default function SiteHeader() {
  const path = usePathname();
  const [lang, setLang] = useState<Lang>("fr");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const t = T[lang];

  useSiteLang(setLang);
  useEffect(() => setLang(readLang("fr")), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the address changes (a link was followed).
  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      menuBtn.current?.focus();
    };
  }, [open]);

  const current = (href: string): "page" | undefined => (path === href ? "page" : undefined);
  const menuItems = [...t.bar.map((label, i) => [label, BAR_URLS[i]]), ...t.more.map((label, i) => [label, MORE_URLS[i]])];
  const total = String(menuItems.length + 1).padStart(2, "0");

  return (
    <>
      <header className={s.bar} data-site-bar="" data-scrolled={scrolled}>
        <a className={s.brand} href={ROUTES.home} aria-label={t.home}>
          Mosa <em>Cucina</em>
        </a>
        <nav className={s.links} aria-label={t.nav}>
          {t.bar.map((label, i) => (
            <a key={BAR_URLS[i]} href={BAR_URLS[i]} aria-current={current(BAR_URLS[i])}>
              {label}
            </a>
          ))}
        </nav>
        <div className={s.right}>
          <div className={s.lang} role="group" aria-label={t.lang}>
            {(["fr", "en"] as const).map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setSiteLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            ref={menuBtn}
            type="button"
            className={s.menuBtn}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            {t.menu}
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        className={s.menu}
        data-site-menu=""
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label={t.menuTitle}
        inert={!open}
      >
        <div className={s.menuTop}>
          <span className={s.menuLabel}>
            <i aria-hidden="true">●</i> {t.menuTitle}
          </span>
          <button ref={closeBtn} type="button" className={s.close} onClick={() => setOpen(false)}>
            {t.close} ✕
          </button>
        </div>
        <nav className={s.menuLinks} aria-label={t.menuTitle}>
          {menuItems.map(([label, href], i) => (
            <a
              key={href}
              href={href}
              aria-current={current(href)}
              style={{ transitionDelay: open ? 120 + i * 60 + "ms" : "0ms" }}
              onClick={() => setOpen(false)}
            >
              {label}
              <small>
                {String(i + 2).padStart(2, "0")} / {total}
              </small>
            </a>
          ))}
        </nav>
        <div className={s.menuBot}>
          <a className={s.menuMail} href={"mailto:" + MAIL}>
            {MAIL}
          </a>
          <span className={s.menuNote}>
            Casablanca · Marrakech · Rabat —{" "}
            <a href={WHATSAPP} target="_blank" rel="noopener">
              {t.start}
            </a>
          </span>
        </div>
      </div>
    </>
  );
}
