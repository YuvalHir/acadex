import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

// Language regression checks for migrated pack entries. These catch the mismatch
// patterns found in the Phase 7 grammar review (see docs/LANGUAGE_REVIEW.md).
type Pair = { correct: string; flippedLogic: string };
type Entry = {
  word: string;
  sentences: string[];
  everyday: string;
  everydays?: string[];
  trueMeaningPairs?: Pair[];
};

function loadMigrated(): Entry[] {
  const out: Entry[] = [];
  for (const lvl of [4, 5, 6, 7, 8, 9, 10]) {
    const f = path.resolve(__dirname, `../../../public/packs/level-${lvl}.json`);
    const arr = JSON.parse(fs.readFileSync(f, 'utf8')) as Entry[];
    for (const e of arr) if (e.trueMeaningPairs) out.push(e);
  }
  return out;
}

const NP_LEAD = /^(study of|science of|ability to|way of|kind of|sense of|state of|process of|act of|quality of|being |taking part|making )/i;
const OK_BEFORE = /^(a|an|the|his|her|their|our|your|my|its|this|that|these|those|each|every|some|any|no|another|of)$/i;
const ALLOWED_PHRASE_FIRST_WORD_AFTER_ADJ = true;

describe('Phase 7 pack language', () => {
  const entries = loadMigrated();

  it('has migrated entries to check', () => {
    expect(entries.length).toBeGreaterThan(1000);
  });

  it('true-meaning paraphrases do not contain the target word itself', () => {
    const bad: string[] = [];
    for (const e of entries) {
      const re = new RegExp(`\\b${e.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      for (const p of e.trueMeaningPairs ?? []) {
        if (re.test(p.correct) || re.test(p.flippedLogic)) bad.push(`${e.word}: ${p.correct}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it('true-meaning sentences have correct a/an, no repeated words, and start with a capital', () => {
    const bad: string[] = [];
    for (const e of entries) {
      for (const p of e.trueMeaningPairs ?? []) {
        for (const s of [p.correct, p.flippedLogic]) {
          if (/(^|\s)a\s+(?=[aeiou])(?!(uni|use|eu|one|once))/i.test(s) && !/like a or e/.test(s)) bad.push(`${e.word}: a+vowel: ${s}`);
          if (/(^|\s)an\s+(?=[bcdfghjklmnpqrstvwxyz])(?!(hour|honest|honou?r|heir))/i.test(s)) bad.push(`${e.word}: an+consonant: ${s}`);
          if (/\b(\w+)\s+\1\b/i.test(s) && !/\b(had had|that that)\b/i.test(s)) bad.push(`${e.word}: repeated word: ${s}`);
          if (/^[a-z]/.test(s)) bad.push(`${e.word}: lowercase start: ${s}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('noun-phrase everyday phrases are not dropped bare into verb or preposition slots', () => {
    const bad: string[] = [];
    for (const e of entries) {
      e.sentences.forEach((s, i) => {
        const phrase = (e.everydays?.[i] || e.everyday || '').trim();
        if (!NP_LEAD.test(phrase)) return;
        const m = new RegExp(`\\b${e.word}\\w*`, 'i').exec(s);
        if (!m) return;
        const prev = s.slice(0, m.index).trim().split(/\s+/).filter(Boolean).pop();
        if (prev && !OK_BEFORE.test(prev) && ALLOWED_PHRASE_FIRST_WORD_AFTER_ADJ) {
          // An adjective before the slot ("A healthy", "famous for its") is fine only for noun phrases
          // that read as a noun; flag verbs/prepositions that need a determiner.
          if (/^(studies|studied|study|teaches|teach|in|at|from|about|for|with|on|by|to|loves|likes|read|discussed|chose)$/i.test(prev)) {
            bad.push(`${e.word}[${i}]: "${prev} ${phrase}"`);
          }
        }
      });
    }
    expect(bad).toEqual([]);
  });
});
