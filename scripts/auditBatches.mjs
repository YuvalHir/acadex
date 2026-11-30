// Heuristic language audit for authored pack batches.
// Usage: node scripts/auditBatches.mjs [firstBatch] [lastBatch] [--all]
// Prints flagged substituted sentences; --all prints every sentence.
import fs from 'node:fs';
const [a = '1', b = '999', ...rest] = process.argv.slice(2);
const all = rest.includes('--all');
const vowel = /^[aeiou]/i;
const NP_LEAD = /^(study of|science of|act of|process of|state of|way of|ability to|quality of|type of|kind of|something|someone|person who|being |having |making |taking |fact of|feeling of|condition of|sense of)/i;
export function flags(sentence, everyday, word) {
  const f = [];
  const s = sentence;
  if (/\ba\s+(?=[aeiou])/i.test(s) && !/\ba\s+(uni|use|eu|one|once|ubiq)/i.test(s)) f.push('a-before-vowel');
  if (/\ban\s+(?=[bcdfghjklmnpqrstvwxyz])/i.test(s) && !/\ban\s+(hour|honest|honou?r|heir)/i.test(s)) f.push('an-before-consonant');
  if (/\b(\w+)\s+\1\b/i.test(s)) f.push('repeated-word');
  if (/^[a-z]/.test(s)) f.push('lowercase-start');
  if (everyday && NP_LEAD.test(everyday)) f.push('noun-phrase-lead:' + everyday);
  if (/\s{2,}|\s[,.]/.test(s)) f.push('spacing');
  return f;
}
const out = [];
for (let n = +a; n <= Math.min(+b, 999); n++) {
  const p = `scripts/packBatch${n}.json`;
  if (!fs.existsSync(p)) continue;
  const js = JSON.parse(fs.readFileSync(p, 'utf8'));
  for (const e of js) {
    e.pairs.forEach((pr, i) => {
      const ev = (e.everydays && e.everydays[i]) || e.everyday;
      const fl = flags(pr[0], ev, e.word);
      if (fl.length || all) out.push({ batch: n, word: e.word, i, flags: fl, text: pr[0] });
      const fl2 = flags(pr[1], null, e.word).map((x) => 'flipped:' + x);
      if (fl2.length) out.push({ batch: n, word: e.word, i, flags: fl2, text: pr[1] });
    });
  }
}
for (const o of out) console.log(`b${o.batch}\t${o.word}\t${o.flags.join(',')}\t${o.text}`);
console.error(`${out.length} lines`);
