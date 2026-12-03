// Name the Final Boss — a make.fun entry.
//
// The entry is a single boss name, three words and nothing else. The
// program's whole job is to write exactly that name to entry.txt, with no
// trailing newline, no caption and no explanation attached.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The boss: Veyl, a name with no history behind it, carrying the epithet
// "the Unwritten" — the one fight the story never wrote down, because no
// hero ever lived to tell it.
const bossName = "Veyl";
const epithet = "the Unwritten";
const entry = `${bossName} ${epithet}`;

// The gate only accepts 1–60 characters of real text, so refuse to write
// anything that would fail it instead of silently shipping a bad entry.
if (entry.length < 1 || entry.length > 60 || entry.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${entry.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = resolve(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${entryPath}`);
