import ngslRaw from '../data/ngsl.json';
import nawlRaw from '../data/nawl.json';
import connectorsRaw from '../data/connectors.json';
import type { ConnectorCategory, ConnectorCategoryId, ConnectorEntry } from '../types';

type WordFamilyMap = Record<string, string[]>;
type NgslBands = Record<string, WordFamilyMap>;

const ngslMap = new Map<string, string>();
const nawlMap = new Map<string, string>();

// Build O(1) lookup tables from CC BY-SA 4.0 NGSL & NAWL datasets
for (const band of Object.values(ngslRaw as NgslBands)) {
  for (const [headword, variants] of Object.entries(band)) {
    const hw = headword.toLowerCase();
    ngslMap.set(hw, hw);
    for (const v of variants) {
      ngslMap.set(v.toLowerCase(), hw);
    }
  }
}

for (const [headword, variants] of Object.entries(nawlRaw as WordFamilyMap)) {
  const hw = headword.toLowerCase();
  nawlMap.set(hw, hw);
  for (const v of variants) {
    nawlMap.set(v.toLowerCase(), hw);
  }
}

// Common extra function words / contractions / academic glue not always listed as bare forms
const EXTRA_STOP_WORDS = new Set([
  'also', 'although', 'among', 'another', 'any', 'anything', 'around', 'because',
  'before', 'being', 'between', 'beyond', 'both', 'cannot', 'could', 'despite',
  'during', 'either', 'enough', 'even', 'every', 'everyone', 'everything', 'few',
  'first', 'former', 'further', 'hence', 'however', 'including', 'into', 'itself',
  'latter', 'less', 'likewise', 'many', 'may', 'might', 'more', 'moreover', 'most',
  'much', 'must', 'neither', 'never', 'nonetheless', 'nor', 'nothing', 'often',
  'once', 'only', 'other', 'others', 'otherwise', 'our', 'ours', 'ourselves',
  'over', 'perhaps', 'quite', 'rather', 'really', 'regarding', 'same', 'several',
  'should', 'since', 'some', 'someone', 'something', 'sometimes', 'still', 'such',
  'than', 'that', 'their', 'theirs', 'them', 'themselves', 'then', 'there',
  'thereby', 'therefore', 'these', 'they', 'this', 'those', 'though', 'through',
  'throughout', 'thus', 'together', 'toward', 'towards', 'under', 'unless', 'until',
  'upon', 'used', 'using', 'very', 'via', 'well', 'were', 'what', 'whatever',
  'when', 'whenever', 'where', 'whereas', 'whereby', 'whether', 'which', 'while',
  'whilst', 'whom', 'whose', 'will', 'with', 'within', 'without', 'would', 'yet',
  'your', 'yours', 'yourself', 'zero', 'one', 'two', 'three', 'four', 'five',
  'six', 'seven', 'eight', 'nine', 'ten', 'hundred', 'thousand', 'million',
]);

export const CONNECTOR_CATEGORIES = connectorsRaw.categories as Record<
  ConnectorCategoryId,
  ConnectorCategory
>;

// Sort connectors longest-phrase-first for greedy accurate matching
export const CONNECTORS: ConnectorEntry[] = [...(connectorsRaw.connectors as ConnectorEntry[])].sort(
  (a, b) => b.phrase.length - a.phrase.length
);

const CONNECTOR_PHRASE_WORDS = new Set<string>();
for (const c of CONNECTORS) {
  for (const w of c.phrase.toLowerCase().split(/\s+/)) {
    CONNECTOR_PHRASE_WORDS.add(w);
  }
}

/**
 * Strips common English inflectional endings to find a canonical stem
 * when a word is not directly listed in NGSL/NAWL word-family tables.
 */
function fallbackStem(word: string): string {
  if (word.length <= 4) return word;
  if (word.endsWith('ies') && word.length > 5) return word.slice(0, -3) + 'y';
  if (word.endsWith('ied') && word.length > 5) return word.slice(0, -3) + 'y';
  if (word.endsWith('ing') && word.length > 6) {
    const base = word.slice(0, -3);
    if (ngslMap.has(base) || nawlMap.has(base)) return base;
    if (ngslMap.has(base + 'e') || nawlMap.has(base + 'e')) return base + 'e';
    return base;
  }
  if (word.endsWith('ed') && word.length > 5) {
    const base = word.slice(0, -2);
    if (ngslMap.has(base) || nawlMap.has(base)) return base;
    if (ngslMap.has(base + 'e') || nawlMap.has(base + 'e')) return base + 'e';
    return base;
  }
  if (word.endsWith('es') && word.length > 4) {
    const base = word.slice(0, -2);
    if (ngslMap.has(base) || nawlMap.has(base)) return base;
  }
  if (word.endsWith('s') && !word.endsWith('ss') && !word.endsWith('is') && word.length > 4) {
    const base = word.slice(0, -1);
    if (ngslMap.has(base) || nawlMap.has(base)) return base;
    return base;
  }
  return word;
}

export function normalizeLemma(rawToken: string): string {
  const clean = rawToken.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
  if (!clean) return '';

  const directNawl = nawlMap.get(clean);
  if (directNawl) return directNawl;

  const directNgsl = ngslMap.get(clean);
  if (directNgsl) return directNgsl;

  const stemmed = fallbackStem(clean);
  return nawlMap.get(stemmed) ?? ngslMap.get(stemmed) ?? stemmed;
}

export type TokenTier = 'basic' | 'known' | 'nawl' | 'advanced';

export function classifyToken(rawToken: string, knownWords: Set<string>): {
  lemma: string;
  tier: TokenTier;
} {
  const clean = rawToken.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '');
  if (!clean || clean.length < 3 || /^\d+$/.test(clean)) {
    return { lemma: clean, tier: 'basic' };
  }

  const lemma = normalizeLemma(clean);
  if (!lemma || lemma.length < 3) {
    return { lemma, tier: 'basic' };
  }

  if (knownWords.has(clean) || knownWords.has(lemma)) {
    return { lemma, tier: 'known' };
  }

  if (EXTRA_STOP_WORDS.has(clean) || EXTRA_STOP_WORDS.has(lemma)) {
    return { lemma, tier: 'basic' };
  }

  if (nawlMap.has(clean) || nawlMap.has(lemma)) {
    return { lemma, tier: 'nawl' };
  }

  if (ngslMap.has(clean) || ngslMap.has(lemma)) {
    return { lemma, tier: 'basic' };
  }

  // Filter out proper nouns (capitalized mid-sentence words) and ultra-short abbreviations
  return { lemma, tier: 'advanced' };
}

export function isConnectorWord(word: string): boolean {
  return CONNECTOR_PHRASE_WORDS.has(word.toLowerCase());
}

export function getLexiconStats(): { ngslEntries: number; nawlEntries: number; connectors: number } {
  return {
    ngslEntries: ngslMap.size,
    nawlEntries: nawlMap.size,
    connectors: CONNECTORS.length,
  };
}
