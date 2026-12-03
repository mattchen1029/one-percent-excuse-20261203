// The One Percent Excuse — a make.fun program/v1 entry.
// Writes exactly one line: the excuse a laptop gives as it dies at 1% battery.
// The gate: /output/entry.txt must be UTF-8 text, 1-200 characters, not only
// whitespace. This program validates that gate itself before writing, so a
// bad line fails loudly here instead of silently at grading time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line. First person, the laptop speaking: it kept the user's tabs alive
// on its last percent, noticed nothing was saved, and chose to quit rather
// than die — a resignation, not a failure. One breath, no setup to pay off.
const LINE =
  "Forty-seven tabs open, one percent left, zero saves \u2014 I didn't die, I quit.";

// The gate, checked the same way the sealed scorer checks it.
function gate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line is ${line.length} characters; the gate needs 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be exactly one line");
  }
}

function main(): void {
  gate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
  const outFile = outDir.endsWith(".txt") ? outDir : join(outDir, "entry.txt");
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, LINE, "utf8");
  // Read it back: the file the grader gates must be byte-identical to the
  // line this program validated, with no trailing newline added.
  const roundTripped = readFileSync(outFile, "utf8");
  if (roundTripped !== LINE) {
    throw new Error("written entry.txt does not match the validated line");
  }
  console.log(`wrote ${LINE.length} characters to ${outFile}`);
  console.log(LINE);
}

main();
