// The Last Slice Says Goodbye — make.fun bounty
// u-starguin-the-last-slice-says-goodbye-acce4e5c
//
// The entry is one line, at most 200 characters: the farewell speech of
// the last slice of pizza, spoken just before someone eats it. This
// program writes exactly that line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), then reads it back and verifies it is
// a single non-blank line within the 1..200 character gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  // One breath, one voice: the slice stayed behind on purpose, so being
  // eaten is a reunion, not a leftover. The em dash counts as one char.
  "I stayed behind on purpose \u2014 somebody had to be the one you came back for, so eat me like a reunion, not a leftover.";

const MAX_CHARS = 200;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate checks on the line itself, before anything is written.
if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  fail(`line is ${LINE.length} characters, outside the 1..${MAX_CHARS} gate`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the line we wrote.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  fail("read-back mismatch: entry.txt does not match the line");
}

console.log(`wrote ${written.length} characters to ${outPath}`);
