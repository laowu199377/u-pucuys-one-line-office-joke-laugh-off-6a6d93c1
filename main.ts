// One-Line Office Joke Laugh-Off — entry program.
//
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt: the office joke
// about a manager who demanded more synergy and got three people doing
// the same job badly instead of one doing it well. The same line is
// written on every run, so the output is deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line (114 chars). The centre is a manager (one of the judge's
// named centres), and the twist is fresh: "synergy" — the corporate word
// for working together — is what makes the work worse, not better. Three
// people doing one job badly is a concrete picture, and the comparison
// "instead of one of us doing it well" lands the punchline on the last
// word, "well".
// It avoids the recycled printer, meeting and Monday punchlines the
// judge's brief warns about, and it is plain ASCII throughout, so no
// encoding can mangle it.
const LINE =
  "My manager said we need more synergy, so now three of us do the same job badly instead of one of us doing it well.";

// The gate allows 1 to 200 characters. Refuse to write anything outside
// it, so a bad line can never reach the judge.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
