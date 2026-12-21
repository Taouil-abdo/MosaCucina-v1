// Every page address of the site, in one place. The Mosa components link with
// these, and next.config.ts uses them to redirect the old Framer addresses.
// To change an address, change it here only.
export const ROUTES = {
  home: "/",
  services: "/services",
  realisations: "/realisations",
  about: "/a-propos",
  contact: "/contact",
  studio: "/configurateur",
  space: "/mon-espace",
  support: "/support",
  privacy: "/confidentialite",
  legal: "/mentions-legales",
  cookies: "/cookies",
} as const

export type RouteName = keyof typeof ROUTES

// On Framer the pages lived under /mosa-website/<old address>. Old links
// (Google, WhatsApp messages, bookmarks) are redirected to the new address.
export const FRAMER_BASE = "/mosa-website"
export const FRAMER_PAGES: Record<string, RouteName> = {
  home: "home",
  services: "services",
  realisations: "realisations",
  "a-propos": "about",
  contact: "contact",
  configurateur: "studio",
  "mon-espace": "space",
  support: "support",
  confidentialite: "privacy",
  "mentions-legales": "legal",
  cookies: "cookies",
}
