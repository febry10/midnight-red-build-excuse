// Midnight Red Build: Funniest Agent Excuse
// Writes one line — the funniest excuse an AI coding agent gives
// when the build is still red at midnight — to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The build is still red at midnight because my last commit promised the tests a day off — and they took it literally.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(LINE);
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
