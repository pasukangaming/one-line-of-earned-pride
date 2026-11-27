// One Line of Earned Pride — make.fun bounty u-mang-one-line-of-earned-pride-a0138557
// Writes a single line of quiet, earned pride (1-240 chars) to /output/entry.txt.
// Deterministic: the same line every run, no input, no network, exit 0.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line: forty years of night shifts, and the lighthouse keeper finally
// watches her own granddaughter's boat follow the beam home — the long
// effort landing in one quiet moment, no trophy, no speech, just sleep.
const LINE =
  "After forty years of night shifts, Marta watched her granddaughter's boat follow the lighthouse beam home through the fog — and finally let herself sleep.";

const OUT = "/output/entry.txt";

// The gate requires 1-240 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  console.error(`entry is ${LINE.length} chars, outside the 1-240 range`);
  process.exit(1);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");
