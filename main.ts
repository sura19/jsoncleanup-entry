// JSON Cleanup Sprint entry.
//
// The competition harness runs this program and judges the text it writes
// to /output/entry.txt. That text is a self-contained Node.js 22 program
// for the cleanup task: read a JSON array of records from stdin, keep the
// first record for each id, sort the survivors by ascending numeric id,
// and write the resulting JSON array to stdout with every field preserved.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// Keep the first record for each id, then sort by ascending numeric id.
const { readFileSync } = require("node:fs");

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: the first record seen for an id wins, so later duplicates are
// dropped even when their other fields differ. Records are stored as
// parsed, untouched, which preserves every field.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Explicit comparisons sort negatives and large safe-integer ids
// numerically, never as strings.
const cleaned = [...firstById.values()].sort((left, right) =>
  left.id < right.id ? -1 : left.id > right.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(cleaned));
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), program, "utf8");
