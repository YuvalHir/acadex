export interface SnapChunkOption {
  id: number;
  text: string;
}

export interface ChunkSnapPuzzle {
  orderedChunks: string[];
  shuffledOptions: SnapChunkOption[];
}

const CLAUSE_SPLIT_WORDS = new Set([
  'and',
  'but',
  'yet',
  'while',
  'whereas',
  'although',
  'albeit',
  'because',
  'since',
  'unless',
  'until',
  'when',
  'where',
  'which',
  'that',
  'thereby',
  'before',
  'after',
  'with',
  'without',
  'during',
  'across',
  'through',
  'into',
  'from',
]);

function stableHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Deterministically splits any sentence into 4 natural phrase chunks
 * (respecting commas, semicolons, em-dashes, and clause-boundary words).
 */
export function splitIntoFourChunks(sentence: string): string[] {
  const clean = sentence.trim().replace(/\s+/g, ' ');
  const words = clean.split(' ').filter(Boolean);

  if (words.length <= 4) {
    // Pad gracefully if ultra-short (rare; bank sentences are >= 8 words)
    return words.length === 4 ? words : [clean];
  }

  // Score every inter-word boundary i (between word i-1 and word i)
  const n = words.length;
  const targetQuarter = n / 4;
  const idealSplits = [targetQuarter, targetQuarter * 2, targetQuarter * 3];

  const boundaryScore = (idx: number): number => {
    const prev = words[idx - 1];
    const next = words[idx].toLowerCase().replace(/[^a-z]/g, '');
    let bonus = 0;
    if (/[,;—:-]$/.test(prev)) bonus += 3.5;
    if (CLAUSE_SPLIT_WORDS.has(next)) bonus += 2.0;
    return bonus;
  };

  let bestTriplet: [number, number, number] = [
    Math.max(1, Math.round(targetQuarter)),
    Math.max(2, Math.round(targetQuarter * 2)),
    Math.max(3, Math.round(targetQuarter * 3)),
  ];
  let bestScore = -Infinity;

  for (let i = 1; i <= n - 3; i++) {
    for (let j = i + 1; j <= n - 2; j++) {
      for (let k = j + 1; k <= n - 1; k++) {
        // Prefer chunks >= 2 words when sentence has >= 8 words
        const sizes = [i, j - i, k - j, n - k];
        const minPenalty = n >= 8 && sizes.some((s) => s < 2) ? -6 : 0;

        const balancePenalty =
          Math.abs(i - idealSplits[0]) +
          Math.abs(j - idealSplits[1]) +
          Math.abs(k - idealSplits[2]);

        const naturalBonus = boundaryScore(i) + boundaryScore(j) + boundaryScore(k);
        const total = naturalBonus + minPenalty - balancePenalty * 0.45;
        if (total > bestScore) {
          bestScore = total;
          bestTriplet = [i, j, k];
        }
      }
    }
  }

  const [a, b, c] = bestTriplet;
  return [
    words.slice(0, a).join(' '),
    words.slice(a, b).join(' '),
    words.slice(b, c).join(' '),
    words.slice(c).join(' '),
  ];
}

export function buildChunkSnapPuzzle(sentence: string): ChunkSnapPuzzle {
  const orderedChunks = splitIntoFourChunks(sentence);
  const options: SnapChunkOption[] = orderedChunks.map((text, id) => ({ id, text }));

  // Deterministic non-identity permutation
  const permutations: number[][] = [
    [1, 3, 0, 2],
    [2, 0, 3, 1],
    [3, 1, 2, 0],
    [1, 0, 3, 2],
    [2, 3, 0, 1],
    [3, 0, 2, 1],
  ];

  if (options.length !== 4) {
    return { orderedChunks, shuffledOptions: options };
  }

  const perm = permutations[stableHash(sentence) % permutations.length];
  return {
    orderedChunks,
    shuffledOptions: perm.map((idx) => options[idx]),
  };
}

export function isChunkSnapCorrect(
  placedIds: number[],
  orderedChunks: string[]
): boolean {
  if (placedIds.length !== orderedChunks.length) return false;
  if (placedIds.every((id, idx) => id === idx)) return true;

  // Also accept exact string equivalence if two chunks happen to have identical text
  const reconstructed = placedIds.map((id) => orderedChunks[id]).join(' ');
  return reconstructed === orderedChunks.join(' ');
}
