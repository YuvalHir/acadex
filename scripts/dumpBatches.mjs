// Usage: node scripts/dumpBatches.mjs first last  -> compact review dump (substituted sentence + decoy-flipped)
import fs from 'node:fs';
const [a, b] = process.argv.slice(2).map(Number);
for (let n = a; n <= b; n++) {
  const f = `scripts/packBatch${n}.json`;
  if (!fs.existsSync(f)) continue;
  for (const e of JSON.parse(fs.readFileSync(f, 'utf8'))) {
    console.log(`[b${n}] ${e.word} (${e.everyday}) dec:${e.decoys.join('/')}`);
    e.pairs.forEach((p) => console.log(`  ${p[0]}  ||  ${p[1]}`));
  }
}
