// Moves a component from the old olive look to the Services look (Inter and
// the Services colours). Prints how many swaps it made in each file.
//
//   node scripts/recolour.mjs components/mosa/MosaHomeMotion.tsx …
//
// The table (docs/superpowers/plans/2026-12-18-one-look.md, Task 4):
//   ink #1C2417 → #111219        stone #EFEDE6 → #F0F0F7
//   olive #4B5B30 as a background fill → #111219, anywhere else → #2E3BFF (the Services blue)
//   lines and mists → #E2E2EB, pale → #E4E4EE, sage → #8FA0FF, muted → #6F707D,
//   creams → #F5F5FA / #F7F7FB, dark olives → #1B1C26 / #2A2B36
//   Hanken Grotesk, Instrument Serif → Inter
//
// Decisions made by reading each use (case by case, as the plan asks):
//   - Material colours stay: Home's island and swatch colours (LAYER_C, MAT_C,
//     FRONT_C, TOP_C), the footer's "Olive" finish swatch, Réalisations'
//     material dots, Studio 3D's finishes, and the 3D scene's plants and glass.
//     Lines that keep an old colour on purpose end in "material colours, kept",
//     which check-look.mjs skips.
//   - 3D background scene (Mosa3D): olive cabinets are a fill → ink; sage → light blue.
//   - Studio 3D: --olive2 (the hover of olive buttons) → the Services blue, as
//     Services buttons turn blue on hover; --paper → #F7F7FB.
//   - Support and legal pages (MosaInfoPages), warm browns by role:
//       small text tones → #6F707D; numbers, dots, focus rings, accents → #2E3BFF;
//       counters → #A2A3B0; light sand fills → #E4E4EE / #E2E2EB;
//       eyebrows on dark → #8FA0FF; long legal body text → #3B3C48 (darker Services grey,
//       for reading); button hover → #2E3BFF; brown shadows → ink shadows.
//     Where those pages set --muted to olive, it is muted text → #6F707D.
//   - Mon espace: the "free-standing" legend colour → #A2A3B0.
//   - Réalisations: dark green body text → #3B3C48.

import { readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";

const BLUE = "#2E3BFF";
const INK = "#111219";

// Old → new, hex (6 digits, any case).
const HEX = {
  "1C2417": INK,
  EFEDE6: "#F0F0F7",
  "222A1B": BLUE,
  "53633A": BLUE,
  E6E2D6: "#E2E2EB",
  E3DFD4: "#E2E2EB",
  E2DED3: "#E2E2EB",
  E6E0D4: "#E2E2EB",
  DCD7CB: "#E2E2EB",
  E3DDD3: "#E2E2EB",
  E5DFD6: "#E2E2EB",
  D9DFC6: "#E4E4EE",
  B9C49A: "#8FA0FF",
  C3CDA2: "#8FA0FF",
  A9B09A: "#A2A3B0",
  "5B6152": "#6F707D",
  "8A8F80": "#A2A3B0",
  F6F1E8: "#F5F5FA",
  F6F1E7: "#F5F5FA",
  F7F6F1: "#F7F7FB",
  F4F1E8: "#F7F7FB",
  F7F4EF: "#F7F7FB",
  F8F6F2: "#F7F7FB",
  F7F5F1: "#F7F7FB",
  F3EFE9: "#F7F7FB",
  FBFAF6: "#F7F7FB",
  "262F20": "#1B1C26",
  "34402B": "#1B1C26",
  "1F2719": "#1B1C26",
  "263020": "#1B1C26",
  "3E4634": "#2A2B36",
  "4A5143": "#2A2B36",
  "4B5B30": BLUE, // after the fills below are done
};

// Old → new, the r,g,b inside rgb()/rgba().
const RGB = {
  "28,36,23": "17,18,25",
  "239,237,230": "240,240,247",
  "75,91,48": "46,59,255",
  "185,196,154": "143,160,255",
  "246,241,232": "245,245,250",
  "247,246,241": "247,247,251",
  "20,26,16": "12,13,18",
};

// Per-file swaps, applied before the table.
const PER_FILE = {
  "MosaKitchenStudioPro.tsx": [
    [/--olive2:#3C4A26/gi, "--olive2:" + BLUE],
    [/--paper:#F7F5EF/gi, "--paper:#F7F7FB"],
  ],
  "Mosa3D.tsx": [[/olive: M\(\{ color: "#4B5B30"/g, 'olive: M({ color: "' + INK + '"']],
  "MosaClientSpace.tsx": [[/#8C7B62/gi, "#A2A3B0"]],
  "MosaRealisationsMotion.tsx": [[/#343A2D/gi, "#3B3C48"]],
  "MosaInfoPages.tsx": [
    [/--muted:#4B5B30/gi, "--muted:#6F707D"],
    [/'Instrument Serif',Georgia,serif/g, "'Inter',system-ui,sans-serif"],
    [/#(?:8A7B6C|81756A|776C62|655A50|665A50|796B5D|8B8075|80776E)(?![0-9a-f])/gi, "#6F707D"],
    [/#(?:A38768|927B62|8B6245|6D513E|B49A77|5B4232)(?![0-9a-f])/gi, BLUE],
    [/#(?:A38D75|9C8C7B)(?![0-9a-f])/gi, "#A2A3B0"],
    [/#(?:D9C8B0|D4B99B)(?![0-9a-f])/gi, "#8FA0FF"],
    [/#(?:E1D7C9|E0D3C1)(?![0-9a-f])/gi, "#E4E4EE"],
    [/#DED7CD(?![0-9a-f])/gi, "#E2E2EB"],
    [/#54493F(?![0-9a-f])/gi, "#3B3C48"],
    [/rgba\(109,81,62,/g, "rgba(46,59,255,"],
    [/rgba\(180,154,119,/g, "rgba(46,59,255,"],
    [/rgba\(55,40,29,/g, "rgba(17,18,25,"],
  ],
};

const KEEP = /material colours, kept/;

export function recolour(src, name) {
  let n = 0;
  const swap = (s, re, to) => s.replace(re, (...m) => (n++, typeof to === "function" ? to(...m) : to));
  const lines = src.split("\n").map((line) => {
    if (KEEP.test(line)) return line;
    let s = line;
    for (const [re, to] of PER_FILE[name] || []) s = swap(s, re, to);
    // Fonts.
    s = swap(s, /(['"])(?:Hanken Grotesk|Instrument Serif)\1/g, (_m, q) => q + "Inter" + q);
    // Olive as a background fill → ink.
    s = swap(s, /(background(?:-color)?\s*:\s*)(?:var\(--olive\)|#4B5B30(?![0-9a-f]))/gi, (_m, p) => p + INK);
    // The table.
    s = swap(s, /#([0-9a-f]{6})(?![0-9a-f])/gi, (m, h) => HEX[h.toUpperCase()] ?? (n--, m));
    s = swap(s, /\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*([,)])/g, (m, r, g, b, end) => {
      const to = RGB[`${r},${g},${b}`];
      if (!to) return n--, m;
      return "(" + to + end;
    });
    return s;
  });
  return { out: lines.join("\n"), n };
}

const files = process.argv.slice(2);
for (const file of files) {
  const raw = readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n");
  const { out, n } = recolour(raw.replace(/\r\n/g, "\n"), basename(file));
  writeFileSync(file, crlf ? out.replace(/\n/g, "\r\n") : out);
  console.log(`${basename(file)}: ${n} swaps`);
}
