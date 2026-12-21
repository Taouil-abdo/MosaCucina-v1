# Mosa team wall — short design

Approved in chat on 2026-12-18 ("Both sites").

## Intent

Give the Mosa Cucina team sections the same design as the TAM site's team
section (Framer `components/tam/v2/T2Equipe.tsx`), so the two group sites
present their people the same way.

## What changes

- One shared team wall, used on **Home** (section 8, "Une équipe, un seul
  interlocuteur.") and **À propos** (section 05, "Les personnes derrière
  votre projet."). It replaces the card grids there.
- TAM's design, unchanged in behaviour:
  - a row of tall portrait panels, greyscale, the name written sideways;
  - hover (mouse), tap or keyboard focus opens one panel wider and in colour;
  - the open panel shows an info card: department tag, name, role,
    description, LinkedIn (when there is one) and tags;
  - below the row, TAM's count line ("Direction · 1  Conseil · 2 …");
  - on a phone the panels become stacked bars that open one at a time;
  - reduced motion turns the transitions off.
- Mosa's colours on a dark ground, matching each site's Support wall today:
  - new site: ink `#111219`, light `#F0F0F7`, blue `#2E3BFF`, soft blue `#8FA0FF`;
  - Framer: ink `#1C2417`, light `#EFEDE6`, olive `#4B5B30`, sage `#B9C49A`
    (the live Framer pages still use the olive look).
- Mosa's own 8 people, in the Home order, Youssef Mosa first, with the Home
  wording (FR and EN). Tags: "Mosa Cucina" and "Groupe TAM" (EN "TAM group").
  The wall opens on the first person with a photo.
- FR/EN follows the page's own switch (the page passes its language in).
- Each page keeps its own heading and lead; À propos loses its filter
  buttons (the count line takes their place).
- Support's group wall (MosaTeamGroupe) stays as it is.

## Approaches considered

1. **One shared wall component, each page keeps its header** (picked):
   one file holds the people and the wall; pages wrap it in their own dark
   section with their own heading. One place to edit names later.
2. Copy the wall into each page file: two copies of the people list to keep
   in step. Rejected.
3. Reuse MosaTeamGroupe as is: it shows the TAM group's 11 people and its
   own heading. Rejected.

## Rules

- Copy never says "fabriqué", "usinage", "ateliers", "machined" or "workshop".
- No new photos; portraits stay on framerusercontent.
- Framer publish only on the user's explicit yes.
