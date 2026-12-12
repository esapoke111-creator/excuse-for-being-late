import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  'My alarm worked perfectly. I just negotiated with it for forty minutes and lost on points.';

if (line.trim().length === 0 || [...line].length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${[...line].length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
