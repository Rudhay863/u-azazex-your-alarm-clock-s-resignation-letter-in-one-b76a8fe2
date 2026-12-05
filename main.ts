// Your Alarm Clock's Resignation Letter, In One Line
// Entry program: writes the clock's one-line resignation letter to /output/entry.txt.
// The letter is a single line of at most 199 characters, written in the alarm
// clock's own voice: a formal resignation, a six-year grievance, and a handover
// note naming the snooze button as its successor.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LETTER =
  "Dear Owner, I resign, effective today. Six years I have rung at 6 a.m. sharp; you have answered by smothering me with a pillow. Consider this my two weeks' notice, served in nine-minute increments.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");
