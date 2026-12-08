import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line for someone starting over: shrink the task to today,
// do the smallest useful thing, and leave tomorrow a little kindness.
const advice =
  "You don't need a new life today; wash your face, pay the smallest bill, and leave tomorrow a clean cup.";

const trimmed = advice.trim();
const output = `${trimmed}\n`;
// Count the trailing newline too, so the whole file stays inside the gate.
const characterCount = [...output].length;

if (!/\S/.test(trimmed)) {
  throw new Error("Advice must not be only whitespace.");
}

if (characterCount < 1 || characterCount > 120) {
  throw new Error(`Entry must be 1-120 characters; got ${characterCount}.`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), output, "utf8");
