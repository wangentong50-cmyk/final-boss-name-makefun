// Name the Final Boss — make.fun entry.
// The joke is the name itself: a boss that sounds like a final exam
// crossed with a tax audit, so it reads epic spoken aloud and fits
// the last fight of a game — a ledger that judges you back.
// Writes one original boss name to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Vexharion, the Last Ledger of the Hollow Crown`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
