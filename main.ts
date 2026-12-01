// Defend Your Weirdest Food Combo in One Line
// Writes a single-line defense of a strange food pairing to /output/entry.txt.
// The grader mounts /output as a bind mount, so this program never removes
// the output directory itself: it only clears the directory's children.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Crushed Hot Cheetos on vanilla ice cream: the cold tames the heat, the crunch meets the cream, and suddenly spicy dessert makes perfect sense.";

// Enforces the competition gate: /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space, and this entry is one line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function clearChildren(dir: string): void {
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  clearChildren(outDir);
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
