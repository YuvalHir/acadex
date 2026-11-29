// Replaces legacy entries (by lemma) in public/packs/level-N.json with authored new-schema entries.
import fs from 'fs';
const batch = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const done = new Set(); 
for (const lvl of [4, 5, 6, 7, 8, 9, 10]) {
  const f = `public/packs/level-${lvl}.json`;
  const arr = JSON.parse(fs.readFileSync(f, 'utf8'));
  let changed = false;
  for (const e of batch) {
    const i = arr.findIndex((x) => (x.lemma ?? x.word) === e.word);
    if (i === -1) continue;
    const pairs = e.pairs.map(([correct, flippedLogic]) => ({ correct, flippedLogic }));
    arr[i] = { word: e.word, difficulty: lvl, sentences: e.sentences, plainMeaning: e.plainMeaning, everyday: e.everyday, ...(e.everydays ? { everydays: e.everydays } : {}),
      trueMeaningPair: pairs[0], trueMeaningPairs: pairs, decoys: e.decoys, hebrew: e.hebrew };
    done.add(e.word); changed = true;
  }
  if (changed) fs.writeFileSync(f, JSON.stringify(arr, null, 2) + '\n');
}
console.log('applied', done.size, 'missing', batch.filter((e) => !done.has(e.word)).map((e) => e.word).join(','));
