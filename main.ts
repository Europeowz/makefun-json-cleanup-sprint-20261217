// Entry program for "JSON Cleanup Sprint: One Program, Perfect Output".
//
// This is a judged-artifact (program/v1) competition: the entry is judged
// on the single text this program writes to /output/entry.txt — the source
// code of a Node.js 22 program that solves the JSON cleanup task. So this
// program writes that solution, byte for byte, to the output directory
// (MAKEFUN_OUTPUT_DIR, or /output) and exits silently. It reads no stdin:
// the grader runs it with stdin closed.
//
// The solution text is held in one string literal so the emitted bytes are
// exactly the code below, deterministic across runs.
import { mkdirSync, writeFileSync } from "node:fs";

// The solution, exactly as it will be judged (1-1000 characters).
const solution = `// JSON cleanup: read a JSON array of objects from stdin, keep the first
// record for each id, sort by ascending numeric id, and write the
// resulting array to stdout.
const fs = require("node:fs");

const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass: the Map keeps the first record seen for each id and drops
// later duplicates, even when they carry different data.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

const unique = [...firstById.values()];
// Numeric sort, so negative and large safe-integer ids order by value,
// never as strings. An empty array stays an empty array.
unique.sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(unique));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, solution, "utf8");
