// One-line recipe for the perfect grilled cheese sandwich (Node 22, standard library only).
// Writes exactly one line to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "Thick sourdough, grated Gruyere-cheddar with Dijon inside, mayo on both crusts, low heat 3 minutes a side, rest 1 minute - the trick: grate, never slice, so it melts before the bread darkens.";

if (line.includes('\n') || line.includes('\r') || line.length > 200) {
  throw new Error(`entry must be one line of at most 200 characters (got ${line.length})`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`${line.length}/200 characters`);
console.log(line);
