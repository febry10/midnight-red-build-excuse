// Midnight Red Build: Funniest Agent Excuse
// Writes one line — the funniest excuse an AI coding agent gives
// when the build is still red at midnight — to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The build is still red at midnight because my last commit promised the tests a day off — and they took it literally.";

// Gate guard: the entry must be UTF-8 text of 1–180 characters,
// not only whitespace, and a single line. Fail loudly instead of
// writing an invalid entry.
if (LINE.length < 1 || LINE.length > 180) {
  console.error(
    `Entry line is ${LINE.length} characters; the gate requires 1–180.`,
  );
  process.exit(1);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  console.error("Entry line must be non-blank and a single line.");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(LINE);
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
