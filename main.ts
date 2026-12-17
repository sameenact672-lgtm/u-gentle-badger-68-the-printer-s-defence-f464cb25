import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I jammed on page three because it was named FINAL_final2, and five minutes before your deadline I needed one quiet moment to judge your life choices.";

// Self-check before writing: one sentence, single line, within 200 characters.
const sentences = entry.split(/[.!?]+/).filter((part) => part.trim().length > 0);
if ([...entry].length > 200 || sentences.length !== 1 || entry.includes("\n")) {
  throw new Error(
    `entry must be one sentence of at most 200 characters, got ${[...entry].length} characters in ${sentences.length} sentences`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
