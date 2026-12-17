// Writes the judged text: a Node.js 22 program (standard library only)
// that cleans a JSON array of records -- first record per id kept, later
// duplicates dropped, survivors sorted by ascending numeric id, every
// field preserved. The text is 1..1000 characters, as the gate requires.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// JSON cleanup: keep the first record per id, sort by numeric id.
// Input is always valid; ids are safe integers; [] stays [].
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass, O(n): a Map remembers the first record seen for each id,
// so a later duplicate -- even with different data -- is dropped and
// the survivor keeps every field exactly as it arrived.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Compare ids as numbers, never as strings: negatives and large
// safe integers order correctly, with no subtraction overflow.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);

// Exactly the resulting JSON array, nothing else on stdout.
process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

// Wrapper-side gate check only: the generated program text is unchanged.
if (program.length < 1 || program.length > 1000) {
  throw new Error(`program is ${program.length} chars, gate allows 1..1000`);
}
for (const piece of ["new Map()", "firstById.has(record.id)", "JSON.stringify(cleaned)"]) {
  if (!program.includes(piece)) {
    throw new Error(`generated program is missing: ${piece}`);
  }
}
if (!program.endsWith("\n")) {
  throw new Error("generated program must end with a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), program, "utf8");
