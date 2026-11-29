/**
 * Offline Pack Generator for Acadex
 * Reads NGSL (Band 3) and NAWL (963 lemmas) and batches them in chunks of 10
 * against Google Gemini (e.g. gemini-3.5-flash-lite), local Ollama, or any
 * OpenAI-compatible API, resuming safely and writing public/packs/level-1.json..level-10.json.
 *
 * Usage:
 *   1. Put GEMINI_API_KEY=... in .env (gitignored)
 *   2. Run: npx tsx scripts/generatePacks.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PACKS_DIR = path.join(ROOT, 'public', 'packs');

// Load .env automatically if present in project root
function loadDotEnv() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadDotEnv();

/** Phase 7 schema, identical to the in-app LLM extraction (src/engine/llmClient.ts). */
interface RawPackEntry {
  word: string;
  difficulty: number;
  /** 3 sentences, each containing `word` in the same written form. */
  sentences: string[];
  /** Plain-English meaning plus one everyday synonym. */
  plainMeaning: string;
  /** Paraphrase of sentences[0] that keeps the logic vs one that flips it. */
  trueMeaningPair: { correct: string; flippedLogic: string };
  hebrew: string;
  /** Optional everyday phrase that can replace `word` in sentences[0] (Upgrade game). */
  everyday?: string;
}

const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const PROVIDER =
  process.env.LLM_PROVIDER || (GEMINI_KEY ? 'gemini' : 'openai_compatible');
const BASE_URL = (process.env.LLM_BASE_URL || 'http://localhost:11434/v1').replace(/\/+$/, '');
const API_KEY = process.env.LLM_API_KEY || GEMINI_KEY || 'ollama';
const MODEL =
  process.env.LLM_MODEL || (PROVIDER === 'gemini' ? 'gemini-3.5-flash-lite' : 'llama3.2');
const BATCH_SIZE = 10;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function callLLM(prompt: string): Promise<string> {
  if (PROVIDER === 'gemini') {
    if (!API_KEY || API_KEY === 'ollama') {
      throw new Error(
        'Missing GEMINI_API_KEY. Create a .env file in the project root with GEMINI_API_KEY=your_key'
      );
    }
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      MODEL
    )}:generateContent`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.25,
          responseMimeType: 'application/json',
        },
      }),
    });
    if (!res.ok) {
      const errText = await res.text();
      const err = new Error(`Gemini error ${res.status}: ${errText}`) as Error & {
        status?: number;
      };
      err.status = res.status;
      throw err;
    }
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    return data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  }

  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.25,
      messages: [
        { role: 'system', content: 'Output strictly valid JSON arrays with no markdown fences.' },
        { role: 'user', content: prompt },
      ],
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    const err = new Error(`API error ${res.status}: ${errText}`) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return data.choices?.[0]?.message?.content || '[]';
}

async function callLLMWithRetry(prompt: string, maxAttempts = 4): Promise<string> {
  let delayMs = 2500;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await callLLM(prompt);
    } catch (err) {
      const status = (err as { status?: number })?.status;
      const retryable = status === 429 || status === 500 || status === 503;
      if (!retryable || attempt === maxAttempts) throw err;
      console.warn(`Rate/transient error (${status}), retrying in ${delayMs}ms...`);
      await sleep(delayMs);
      delayMs *= 2;
    }
  }
  return '[]';
}

function parseArray(raw: string): RawPackEntry[] {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/i, '')
    .trim();
  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  const slice = start !== -1 && end > start ? cleaned.slice(start, end + 1) : cleaned;
  const parsed = JSON.parse(slice);
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter(
      (x) =>
        x &&
        typeof x.word === 'string' &&
        Array.isArray(x.sentences) &&
        x.sentences.length >= 3 &&
        x.sentences.every((t: unknown) => typeof t === 'string') &&
        typeof x.plainMeaning === 'string' &&
        x.trueMeaningPair &&
        typeof x.trueMeaningPair.correct === 'string' &&
        typeof x.trueMeaningPair.flippedLogic === 'string' &&
        typeof x.hebrew === 'string' &&
        x.sentences
          .slice(0, 3)
          .every((t: string) => t.toLowerCase().includes(String(x.word).toLowerCase()))
    )
    .map((x) => ({ ...x, sentences: x.sentences.slice(0, 3) }));
}

function readExistingPack(level: number): RawPackEntry[] {
  const filePath = path.join(PACKS_DIR, `level-${level}.json`);
  if (!fs.existsSync(filePath)) return [];
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writePack(level: number, entries: RawPackEntry[]): void {
  fs.mkdirSync(PACKS_DIR, { recursive: true });
  const filePath = path.join(PACKS_DIR, `level-${level}.json`);
  fs.writeFileSync(filePath, JSON.stringify(entries, null, 2));
}

function writePackIndex(levels: number[]): void {
  fs.mkdirSync(PACKS_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(PACKS_DIR, 'index.json'),
    JSON.stringify({ levels: [...levels].sort((a, b) => a - b) }, null, 2)
  );
}

async function main() {
  console.log(`Provider: ${PROVIDER} | Model: ${MODEL}`);

  const ngsl = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'src', 'data', 'ngsl.json'), 'utf8')
  ) as Record<string, Record<string, string[]>>;
  const nawl = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'src', 'data', 'nawl.json'), 'utf8')
  ) as Record<string, string[]>;

  const targets: Array<{ lemma: string; level: number }> = [];
  for (const lemma of Object.keys(ngsl['3000'] || {})) {
    targets.push({ lemma, level: 4 });
  }
  const nawlKeys = Object.keys(nawl);
  nawlKeys.forEach((lemma, idx) => {
    const level = 5 + Math.min(5, Math.floor((idx / nawlKeys.length) * 6));
    targets.push({ lemma, level });
  });

  // Resume support: collect already-generated lemmas across level-1..level-10
  const doneLemmas = new Set<string>();
  const packsByLevel = new Map<number, RawPackEntry[]>();
  for (let lvl = 1; lvl <= 10; lvl++) {
    const existing = readExistingPack(lvl);
    packsByLevel.set(lvl, existing);
    for (const e of existing as Array<Partial<RawPackEntry> & { lemma?: string }>) {
      doneLemmas.add(String(e.word ?? e.lemma ?? '').toLowerCase());
    }
  }

  const remaining = targets.filter((t) => !doneLemmas.has(t.lemma.toLowerCase()));
  console.log(
    `Found ${doneLemmas.size} existing entries; ${remaining.length} lemmas left to generate.`
  );

  for (let i = 0; i < remaining.length; i += BATCH_SIZE) {
    const batch = remaining.slice(i, i + BATCH_SIZE);
    const prompt = `Generate learning entries for these ${batch.length} English words (each has a target difficulty level 1-10):
${JSON.stringify(batch)}

For each item, return an object with:
- "word": exact input lemma, lowercase
- "difficulty": integer 1-10 (start from the input level)
- "sentences": array of exactly 3 natural 10-18 word academic sentences in different contexts, each containing "word" verbatim in the same written form
- "plainMeaning": plain-English meaning plus one everyday synonym
- "trueMeaningPair": {"correct": a paraphrase of sentences[0] that keeps its logic, "flippedLogic": a paraphrase that reverses the logic}
- "hebrew": accurate Hebrew translation
- "everyday": a plain phrase that can replace "word" in sentences[0]

Return strictly a JSON array.`;

    try {
      const raw = await callLLMWithRetry(prompt);
      const entries = parseArray(raw);
      for (const entry of entries) {
        const lvl = Math.min(10, Math.max(1, Math.round(Number(entry.difficulty) || 5)));
        const list = packsByLevel.get(lvl) || [];
        if (!list.some((x) => String(x.word ?? '').toLowerCase() === entry.word.toLowerCase())) {
          list.push(entry);
          packsByLevel.set(lvl, list);
        }
      }
      const populatedLevels: number[] = [];
      for (const [lvl, list] of packsByLevel.entries()) {
        if (list.length > 0) {
          writePack(lvl, list);
          populatedLevels.push(lvl);
        }
      }
      writePackIndex(populatedLevels);
      console.log(`Processed ${Math.min(i + BATCH_SIZE, remaining.length)}/${remaining.length}`);
      await sleep(250);
    } catch (err) {
      const msg = String(err);
      console.error(`Batch ${i} failed:`, err);
      if (
        msg.includes('Missing GEMINI_API_KEY') ||
        msg.includes('ECONNREFUSED') ||
        msg.includes('401') ||
        msg.includes('403')
      ) {
        console.error('Aborting early due to configuration or authentication error.');
        process.exit(1);
      }
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
