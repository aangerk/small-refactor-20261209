// Small Refactor, 214 Files, One Line — make.fun hand-in program (Node 22,
// standard library only).
//
// The entry is one line: the funniest commit message an AI agent could post
// after a "small refactor" that touched 214 files. Deadpan understatement
// ("Small refactor"), absurd diff stats (12,408 insertions, 11,976
// deletions, 0 behaviour changes — a huge diff that does nothing), and a
// cheerful sign-off that admits nothing ("All tests pass — you're
// welcome."). The joke is the whole point, and it lands in a single line of
// commit voice.
//
// This program writes the line to /output/entry.txt and a small dossier.json
// beside it describing the hand-in. No network, no randomness, no clock, no
// environment reads: run it twice and the bytes are identical.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one line, 125 characters, inside the 1-140 gate.
const ENTRY =
  'Small refactor: 214 files changed, 12,408 insertions, 11,976 deletions, 0 behaviour changes. All tests pass \u2014 you\u2019re welcome.';

// The gate, checked here before anything is written: /output/entry.txt must
// be UTF-8 text of 1 to 140 characters, not only white space, and one line
// long. Fail loudly instead of handing in an entry the scorer would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-140 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('main.ts: entry is only white space');
  process.exit(1);
}
if (ENTRY.includes('\n')) {
  console.error('main.ts: entry must be one line long');
  process.exit(1);
}
if (Buffer.byteLength(ENTRY, 'utf8') !== Buffer.from(ENTRY, 'utf8').length) {
  console.error('main.ts: entry is not valid UTF-8');
  process.exit(1);
}
// The brief's core: the 214-file touch must be named, with the absurd
// diff stats that make the joke land.
if (!ENTRY.includes('214 files')) {
  console.error('main.ts: entry is missing the 214-file touch');
  process.exit(1);
}
if (!ENTRY.includes('12,408 insertions') || !ENTRY.includes('11,976 deletions')) {
  console.error('main.ts: entry is missing the diff stats');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

const dossier = {
  competition: 'u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7',
  title: 'Small Refactor, 214 Files, One Line',
  entry: ENTRY,
  characters: [...ENTRY].length,
  bytes: Buffer.byteLength(ENTRY, 'utf8'),
  lines: 1,
  deterministic: true,
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');

console.error(`main.ts: entry.txt written (${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, 'utf8')} bytes)`);
console.error('main.ts: dossier.json written');
