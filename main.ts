// One Line: The Fridge at Midnight
// Writes the single entry sentence to /output/entry.txt (gate: 1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryLine =
  "At midnight I eat shredded cheese by the handful, standing in the fridge light, barefoot, door open, because that way it isn't a meal, it's a rumor.";

// Gate guard: one sentence, 1-280 characters, never only whitespace.
if (entryLine.length < 1 || entryLine.length > 280 || !entryLine.trim()) {
  throw new Error(`entry gate failed: ${entryLine.length} chars`);
}
if ((entryLine.match(/\./g) ?? []).length !== 1 || !entryLine.endsWith(".")) {
  throw new Error("entry gate failed: not one sentence");
}

const target = "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, entryLine, "utf8");
console.log(`wrote ${entryLine.length} chars to ${target}`);
