import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Sorry I missed the 9 AM call. After 47 minutes on hold, I got a real person at 8:59. I chose her.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  const length = [...entry].length;
  if (length < 1 || length > 120) {
    throw new Error(`Expected 1 to 120 code points, received ${length}.`);
  }
  if (!entry.trim()) throw new Error('The entry contains only whitespace.');
  if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) throw new Error('The entry contains a line break.');
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
