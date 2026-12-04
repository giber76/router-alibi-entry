// The Router's Alibi — make.fun bounty entry
// Writes one comedic line, spoken by a WiFi router, to /output/entry.txt.
// The line must be 1-140 characters of UTF-8 text; the gate rejects anything else.
import { mkdirSync, writeFileSync } from "node:fs";

// The router's alibi: it did not drop the call by accident. It heard the boss
// say "quick question" and, like any sane employee, it ran for its life.
// The gate counts the file's characters, so the line is written with no
// trailing newline: the byte count is exactly the line, nothing else.
const LINE =
  "I didn't drop the call. I heard your boss say 'quick question' and did what any sane employee would do: I ran.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
