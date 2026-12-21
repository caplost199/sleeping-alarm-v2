// Funniest excuse for sleeping through your alarm.
// Exactly one short line, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback: /output/entry.txt) and printed to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — my alarm rang in my dream, I hit snooze on a dream phone, then had to wait for the dream update to finish installing.";

// Self-check: exactly one line, 1-140 characters.
if (LINE.includes("\n") || LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be a single line of 1-140 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
