# Mosa Cucina — Next.js site

The Mosa Cucina website, moving from Framer to Next.js.
The full plan is in `mosacucinav1/docs/nextjs-plan.md` (the old folder, which stays the Framer copy).

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## How it's built

One look on every page, taken from the Services page: the Inter font, background #F0F0F7, ink #111219, blue #2E3BFF.

- `app/layout.tsx` — loads Inter (`@fontsource/inter`) and puts the one top bar on every page.
- `components/site/SiteHeader.tsx` — that top bar (the Services bar): Services, Réalisations, Studio 3D, À propos, Contact, the FR/EN switch and the full-screen menu.
  Its height is `--site-bar-h` in `app/globals.css` (72 px on a laptop, 60 px on a phone); every page leaves that much room at the top.
- `lib/lang.ts` — the FR/EN choice, shared by the bar and every page (`setSiteLang`, `useSiteLang`; saved as `mosa-lang`).
- `components/mosa/` — the page components. `client.tsx` re-exports them for the pages.
  `rkBase.ts` holds the Services styles (type, buttons, sections, FAQ, dark closing section) that Contact and À propos reuse.
- `components/site/SiteShell.tsx` — room for the bar, then the page, then the footer, for the pages in `app/(site)/` and the 404 and 502 pages.
  `InfoFrame.tsx` is the centred frame around Support and the legal pages.
- `lib/framer.ts` — stands in for the `framer` package the components import (mapped in `tsconfig.json` and `next.config.ts`).
- `lib/routes.ts` — every page address, in one place. The components link with it,
  and `next.config.ts` uses it to redirect the old Framer addresses (`/mosa-website/…`).
- `public/models/mosa-kitchen.glb` — the 3D kitchen on the home page.
- `scripts/check-look.mjs` — run `node scripts/check-look.mjs`: it lists any old font, old (green, brown, cream) colour or banned word
  ("fabriqué", "usinage", "atelier", "machined", "workshop") left in the components, or prints `look ok`.
  Lines ending in `// material colours, kept` are skipped: they are wood and stone colours in the 3D kitchen and the footer's finish dots.
  `scripts/recolour.mjs` is the one-off script that swapped the old colours, with the reason for each choice at the top.

Inter has no → or ↗ arrows, so the browser draws those from another font, as on the Services page.

## Pages

All 21 pages from Framer (505 was dropped). Titles and descriptions are copied from Framer.
Every page has the same top bar.

| Address | Component |
|---|---|
| `/` | MosaHomeMotion |
| `/services` | MosaServicesKinetic |
| `/a-propos` | MosaAboutRk (new design: statement, four commitments, "Fait main, chez vous", team, closing call) |
| `/contact` | MosaContactRk (new design: the WhatsApp form with a live preview, direct contacts, what happens next, FAQ) |
| `/realisations` | MosaRealisationsMotion |
| `/configurateur` | MosaKitchenStudioPro (Studio 3D; loads three.js from esm.sh) |
| `/support` | MosaInfoPages (Support) + MosaTeamGroupe, with the footer |
| `/confidentialite`, `/mentions-legales`, `/cookies` | MosaInfoPages, with the footer |
| `/mon-espace` and `/mon-espace/designs`, `design`, `demandes`, `profil`, `favoris`, `visite`, `suivi`, `aide` | MosaClientSpace (one file, `app/(site)/mon-espace/[[...view]]/page.tsx`, picks the view from the address; hidden from Google), with the footer |
| any unknown address | MosaErrorLuxury 404 (hidden from Google), with the footer |
| a page that crashes | MosaErrorLuxury 502 (hidden from Google), with the footer |

Wording: Services, À propos and Contact use the on-site wording ("fait main, chez vous"), not "atelier" or "fabrication".
The live Framer site still has the old wording, the old colours and the old fonts.

Still French only: the legal pages, Support and the footer (as on the live site).
