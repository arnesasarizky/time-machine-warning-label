// Funniest Time Machine Warning Label
// Writes a single one-line warning label (<=120 chars) to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  // 89 characters: the warranty is void before you buy it, and only your
  // grandfather (who must exist for you to exist) can file the claim.
  "WARNING: Warranty void if used before purchase. Claims must be filed by your grandfather.";

const MAX_CHARS = 120;

function validateEntry(text: string): string[] {
  const problems: string[] = [];
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    problems.push(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be exactly one line");
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    problems.push("entry must not have leading or trailing whitespace");
  }
  return problems;
}

function main(): void {
  const problems = validateEntry(ENTRY);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
  const chars = [...ENTRY];

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== ENTRY) {
    throw new Error("round-trip check failed: written file differs from entry");
  }
  console.log(`entry.txt written (${chars.length} characters)`);
}

main();
