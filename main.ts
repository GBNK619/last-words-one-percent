import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tell my owner I died doing what I loved: 47 open tabs, 3% brightness, and absolutely no regrets about the 2 a.m. doomscroll.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Guard: the gate requires 1 to 200 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Entry line must be 1 to 200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read-back validation: the written file must be byte-identical to the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("Read-back mismatch: entry.txt is not byte-identical to the line");
}

console.log(`Wrote ${LINE.length} characters to ${outPath}`);
