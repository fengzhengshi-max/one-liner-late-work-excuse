// One Line Only: The Late-for-Work Excuse — entry program.
//
// Writes one line of text: the funniest excuse for being late to
// work, kept inside the entry's character cap. It really is an
// excuse for being late, it sounds like something a person would
// actually say at the office door, and it steers clear of the usual
// traffic, alarm clock and flat tyre material. Node 22, no
// dependencies, no network; run it twice and the file is
// byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "My alarm filed for overtime, my car joined a union, and traffic formed a committee — I arrived the moment talks ended.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 120;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`);
}
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
