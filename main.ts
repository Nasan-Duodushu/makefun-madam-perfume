// How to Make Madam Moiselle Perfume — a short DIY "inspired by" recipe
// for the scent at home, under 280 characters. It names every public
// note (top, heart, base) in drops per 10ml jojoba carrier, gives a
// 4-week maceration step, and a patch-test safety note. The counts are
// drops: citrus and florals lead, the resinous base anchors the blend.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = "/output/entry.txt";
const LIMIT = 280;

const RECIPE =
  "10ml jojoba + bergamot 6, orange 4, mandarin 3, orange blossom 2; rose 3, jasmine 3, ylang 2, mimosa 1; patchouli 2, white musk 2, vanilla 1, vetiver 1, tonka 1, opoponax 1 (drops). Rest 4 wks in dark glass, shake weekly. Patch-test 24h; dilute — never apply neat oils to skin.";

function countChars(text: string): number {
  return [...text].length;
}

const n = countChars(RECIPE);
if (n < 1 || n > LIMIT) {
  throw new Error(`recipe is ${n} chars, must be 1-${LIMIT}`);
}
if (RECIPE.includes("\n")) {
  throw new Error("recipe must be a single block of text");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT, RECIPE, "utf8");
console.log(`wrote ${n} chars to ${OUT}`);
