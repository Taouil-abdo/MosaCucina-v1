# One look for the whole site, and new Contact and À propos pages

Approved by the owner on 2026-12-18 ("Yes, run with it"). New Next.js site only; the live Framer site is not changed.

## Intent

The owner likes the Services page best and wants the whole site to feel like one brand, built on it:
the same top bar on every page, the same font, the same colours. Contact and À propos get new designs in that style.

## What is true today

- Services is the only page in its look: font Inter, background `#F0F0F7`, text `#111219`, accent blue `#2E3BFF`,
  greys `#6F707D` / `#A2A3B0`, lines `#E2E2EB`, white cards. Buttons are near-black pills that turn blue on hover;
  blue is used sparingly (labels' dots, numbers, hover, the open FAQ item).
- The other 20 pages, the phone menu and the footer use the Framer brand look: Hanken Grotesk, olive `#4B5B30`,
  ink `#1C2417`, stone `#EFEDE6`, mist, sage, cream. Each component has these colours written into its own CSS,
  inline styles and 3D scene settings.
- Top bars today: Services, À propos and Contact each have their own (same shape as Services, in olive);
  Home, Réalisations and Studio 3D have their own, different ones; the other 14 pages use the bar copied from Framer (`SiteShell`).
- Every page component keeps its language in `localStorage` (`mosa-lang`) and reads it on load.

## Goals

1. One top bar on every page, copied from the Services one: "Mosa *Cucina*" wordmark, links, FR/EN switch,
   a "Menu" pill that opens the full-screen dark menu. Fixed at the top, clear over the hero, frosted once you scroll.
   - In the bar: Services, Réalisations, Studio 3D, À propos, Contact.
   - In the menu: those, plus Mon espace and Support.
   - The FR/EN switch changes the language of the page under it, and the page's own switch (where one stays) updates the bar.
2. Inter and the Services colours on every page: footer, phone menu, Mon espace, legal pages, error pages, Studio 3D, and the 3D scenes' backgrounds.
3. A new Contact page in the Services style: a big opening line ("Parlons de votre projet."),
   the guided form that prepares a WhatsApp message (kept working), direct contacts (WhatsApp, phone, email) and the cities served,
   "what happens after your message" in 4 steps, a short FAQ, the dark closing section.
4. A new À propos page in the Services style: opening statement, what Mosa believes, the 4 commitments,
   "Fait main, chez vous" with photos, the team, a closing call to start a project.

## Non-goals

- No change to the live Framer site.
- No new photos: only images the site already uses (not the owner's `mosaPicture` folder).
- No new claims or facts in the copy; the existing French and English texts are reused.
- Studio 3D's tool (its own toolbar, 3D view, prices) keeps working as it does; only its colours and font change.

## Anti-goals (a failure even if it "works")

- Wording that says "atelier", "fabrication/fabriqué", "usinage", "workshop", "machined" or "factory": Mosa builds by hand at the client's home.
- Kitchen finishes in Studio 3D or photos changing colour: material swatches (wood, stone, brass, lacquer) keep their colours.
- Two top bars on one page, or a page whose language no longer switches.
- Text hidden under the fixed top bar.

## Approaches considered

1. **Re-colour each page's own styles with one colour table, and add one shared top bar** — chosen.
   Keeps every page's layout, animations and features; one table maps each brand colour (hex and rgb forms) to its Services colour,
   applied file by file and checked in the browser. Olive becomes near-black where it fills a background and blue where it colours text,
   borders or icons, which is how Services uses its colours. Colours outside the brand palette (materials, warnings) are left alone.
2. A site-wide stylesheet that overrides colours with `!important` — rejected: it cannot reach inline styles or the 3D scenes, and fights each component's CSS.
3. Rebuild every page from the Services component — rejected: weeks of work, and it would drop the pages' own animations and tools (Studio 3D, Mon espace).

Contact and À propos are new components written in the Services style (its spacing, type sizes, labels, buttons, FAQ and dark closing section),
reusing their current texts, the form logic and the images they already use.

## Decided

- Inter is self-hosted from `@fontsource/inter` (300–700, and 400 italic as Services loads), under its own name; Services' Google Fonts import is removed.
- The language is shared through one small helper: the bar and each page component listen for the same change, so either switch updates both.
- Studio 3D gets the site bar above its own toolbar; its toolbar loses the parts the bar now covers (wordmark, language) where they repeat.

## Left to the builder

- The exact colour for each lesser brand tone (warm greys, dark olives) — pick the Services grey of similar lightness.
- Whether an in-page FR/EN switch (Mon espace, error pages) stays or goes, as long as language still switches.
- Section-by-section layout of the two new pages within the outline above; motion in the Services manner, reduced-motion respected.
