// Funniest Time Machine Warning Label — make.fun entry.
//
// The whole entry is one warning label, printed on the box of a time
// machine that somebody, somewhere, is definitely going to misuse.
// The joke is the paperwork: a warranty that dies the moment you use
// the product the way it was built to be used, and a claims process
// that sends you to a relative who may not exist yet.
//
// This script does exactly one job: it takes the label below, checks
// it against the bounty rules (a single line, between 1 and 120
// characters), writes it to entry.txt, and then reads the file back
// to prove the bytes on disk are the bytes we intended — no trailing
// newline, no stray whitespace, no surprises.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label, exactly as judged. Do not reword it: the humour lives in
// the two deadpan clauses — a warranty voided by use, and a claim
// routed to your grandfather.
const LABEL =
  "WARNING: Warranty void if used before purchase. Claims must be filed by your grandfather.";

// The bounty caps a label at 120 characters and demands exactly one
// line. Anything else is a failed entry, so we refuse loudly instead
// of writing a bad file.
function checkLabel(text) {
  const problems = [];
  if (text.length < 1 || text.length > 120) {
    problems.push(`length ${text.length} is outside the 1-120 range`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("label spans more than one line");
  }
  if (text !== text.trim()) {
    problems.push("label has leading or trailing whitespace");
  }
  return problems;
}

const faults = checkLabel(LABEL);
if (faults.length > 0) {
  console.error(`label rejected: ${faults.join("; ")}`);
  process.exit(1);
}

// The kit hands us an output directory through the environment; when
// run by hand we fall back to the standard /output location.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LABEL, "utf8");

// Round-trip check: what we wrote must be byte-for-byte what we meant.
const backOnDisk = readFileSync(target, "utf8");
if (backOnDisk !== LABEL) {
  console.error("round-trip mismatch: entry.txt differs from the label");
  process.exit(1);
}

console.log(`wrote ${target} (${LABEL.length} of 120 characters, one line)`);
