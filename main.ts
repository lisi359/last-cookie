// Last Cookie Excuse — one line, at most 120 characters, family-friendly.
// No Santa, no puns: the cookie started it. A reindeer-shaped cookie that
// will not break eye contact is a threat, and the stomach is the one
// hiding place nobody at the table can search.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const excuse =
  "It was shaped like a reindeer and kept staring at me, so I acted in self-defense and hid the evidence in my stomach.";

function check(text: string): void {
  const length = [...text].length;
  if (length === 0 || length > 120) {
    throw new Error(`excuse is ${length} chars, cap is 120`);
  }
  if (text.includes("\n")) throw new Error("excuse must stay on one line");
  if (text.trim() !== text) throw new Error("excuse must not have surrounding space");
}

check(excuse);

let destination = "/output/entry.txt";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(destination, excuse, "utf8");
} catch {
  destination = join(process.cwd(), "output", "entry.txt");
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, excuse, "utf8");
}
console.log(
  `last cookie excuse (${[...excuse].length} chars, ${excuse.split(/\s+/).length} words) written to ${destination}`,
);
