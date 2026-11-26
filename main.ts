import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// Rejected Olympic Sports — the calibrated winning line.
// Pipeline: 12 variants, 3-point discard filter (8 survived), pairwise judging
// against the 90 verified top-10 winners; log: batch43/rejected-olympic-variants.md.
// The twist is the event's own rule, stated last: the clerk is on break.
// Verified 133 chars — inside the 1-200 gate; the guard below fails loudly
// rather than shipping an over-long entry.
// Finisher note: entry line untouched; only this comment added at restore.
const ENTRY =
  "The 400m Hurdle of Bureaucracy: athletes clear 12 counters, 3 stamps, and one clerk named Ratna who is on break until further notice.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const trimmed = ENTRY.trim();
if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${trimmed.length}`);
}

const target = resolve(outputDir, "entry.txt");
writeFileSync(target, trimmed, "utf8");
console.log(`entry.txt written (${trimmed.length} chars) -> ${target}`);
