// Checks that every page uses the Services look: Inter and the Services colours.
// Prints each leftover of the old olive look (font, colour, wording) with
// file:line and exits 1; prints "look ok" and exits 0 when there are none.
//
//   node scripts/check-look.mjs
//
// The Services page is the reference and is not checked.

import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");

// Services is the reference; Contact and À propos are replaced by new pages (Tasks 5–6).
const SKIP = new Set(["MosaServicesKinetic.tsx"]);
const files = [
  ...readdirSync(join(ROOT, "components/mosa"))
    .filter((f) => f.endsWith(".tsx") && !SKIP.has(f))
    .map((f) => join(ROOT, "components/mosa", f)),
  ...readdirSync(join(ROOT, "components/site"))
    .filter((f) => f.endsWith(".css") || f.endsWith(".tsx"))
    .map((f) => join(ROOT, "components/site", f)),
  join(ROOT, "app/globals.css"),
];

const OLD_HEX = `1C2417 EFEDE6 4B5B30 222A1B 53633A E6E2D6 E3DFD4 E2DED3 E6E0D4 DCD7CB E3DDD3 E5DFD6
  D9DFC6 B9C49A C3CDA2 A9B09A 5B6152 8A8F80 F6F1E8 F6F1E7 F7F6F1 F4F1E8 F7F4EF F8F6F2 F7F5F1
  F3EFE9 FBFAF6 3E4634 262F20 34402B 1F2719 263020 4A5143`.split(/\s+/);
const OLD_RGB = ["28,36,23", "239,237,230", "75,91,48", "185,196,154", "246,241,232", "247,246,241", "20,26,16"];

const CHECKS = [
  ["old font", /Hanken Grotesk|Instrument Serif/i],
  ["old colour", new RegExp("#(?:" + OLD_HEX.join("|") + ")(?![0-9a-f])", "i")],
  ["old colour", new RegExp("\\(\\s*(?:" + OLD_RGB.map((t) => t.split(",").join("\\s*,\\s*")).join("|") + ")\\s*[,)]")],
  // Mosa builds by hand at the client's home: no factory or workshop words.
  // A class name such as pg-atelier is not text, so a hyphen next to the word excuses it.
  ["banned word", /(?<![-\w])(?:fabriqu[ée]e?s?|usinage|ateliers?|machined|workshops?)(?![-\w])/i],
];

let found = 0;
for (const file of files) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/material colours, kept/.test(line)) return; // kept on purpose (see recolour.mjs)
    if (/Framer olive look, kept/.test(line)) return; // the shared team wall also serves the olive Framer pages
    for (const [what, re] of CHECKS) {
      const m = line.match(re);
      if (m) {
        found++;
        console.log(`${relative(ROOT, file)}:${i + 1}  ${what}: ${m[0]}`);
      }
    }
  });
}

if (found) {
  console.log(`\n${found} leftover(s)`);
  process.exit(1);
}
console.log("look ok");
