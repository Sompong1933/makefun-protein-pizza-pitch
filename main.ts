// Entry for make.fun's "Pitch the 1 kg High-Protein Pizza" bounty.
// The pitch itself lives in pitch.txt; this program validates it against
// the bounty gate (1-600 characters, not only white space) and writes it
// to /output/entry.txt, where the judge reads it.
//
// The line: a kilo of pizza pitched through cottage-cheese dough, 300 g
// chicken thigh, tempeh crumble in chilli oil and an egg cracked on top —
// concrete amounts, a 20-minute home-oven bake, and a last slice worth
// fighting over. Short on purpose: the brief rewards tight, vivid pitches.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./pitch.txt", import.meta.url), "utf8").trim();

if (line.length === 0) {
  throw new Error("pitch.txt is empty or whitespace only");
}
if (line.length > 600) {
  throw new Error(`entry must be at most 600 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
