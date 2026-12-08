// u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277 entry (Node 22,
// standard library only): writes one fixed line — the review my houseplant
// would give me as its caretaker, in the plant's own voice — to
// /output/entry.txt. The program runs twice with no network, and both runs
// write the same bytes. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// The output directory is created automatically.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One line, 142 characters: the plant reviews its human — five stars for the
// sun, a rumor of a watering schedule, and apologies it can actually hear.
const TEXT =
  "Two stars. The sunlight is five, the watering is a rumor, and she apologizes to my leaves like I can hear her. I can. It's why I'm still here.";

const outPath = join(OUTPUT_DIR, 'entry.txt');
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(outPath, TEXT);

// Output check: read the file back and verify it byte-for-byte, then check
// the gate — 1 to 199 characters, not only white space — before exiting.
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(TEXT, 'utf8'))) {
  throw new Error('verification failed: entry.txt bytes differ from expected TEXT');
}
const chars = [...written.toString('utf8')].length;
if (chars < 1 || chars > 199 || written.toString('utf8').trim().length === 0) {
  throw new Error(`verification failed: entry is ${chars} characters, outside the 1-199 gate`);
}
console.log(`wrote ${outPath} (${chars} characters, single line)`);
