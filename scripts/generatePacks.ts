/**
 * Offline Pack Generator for Acadex
 * Reads NGSL (Band 3) and NAWL (963 lemmas) and batches them in chunks of 10
 * against local Ollama or any OpenAI-compatible / Gemini endpoint, resuming safely
 * and writing compact static JSON packs to public/packs/level-1.json..level-10.json.
 *
 * Usage:
 *   LLM_BASE_URL=http://localhost:11434/v1 LLM_MODEL=llama3.2 npx tsx scripts/generatePacks.ts
 *   LLM_PROVIDER=gemini LLM_API_KEY=... LLM_MODEL=gemini-2.5-flash npx tsx scripts/generatePacks.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PACKS_DIR = path.join(ROOT, 'public', 'packs');

interface RawPackEntry {
  lemma: string;
  level: number;
  chillSentence: string;
  sharpSentence: string;
  l2Rephrase: string;
  synonymDistractors: [string, string];
  l1Hebrew: string;
}

const PROVIDER = process.env.LLM_PROVIDER || 'openai_compatible';
const BASE_URL = (process.env.LLM_BASE_URL || 'http://localhost:11434/v1').replace(/\/+$/, '');
const API_KEY = process.env.LLM_API_KEY || 'ollama';
const MODEL = process.env.LLM_MODEL || (PROVIDER === 'gemini' ? 'gemini-2.5-flash' : 'llama3.2');
const BATCH_SIZE = 10;

async function callLLM(prompt: string): Promise<string> {
  if (PROVIDER === 'gemini') {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      MODEL
    )}:generateContent?key=${encodeURIComponent(API_KEY)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.25, responseMimeType: 'application/json' },
      }),
    });
    if (!res.ok) throw new Error(`Gemini error ${res.status}: ${await res.text()}`);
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
  if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`);
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  return data.choices?.[0]?.message?.content || '[]';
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
  return parsed.filter(
    (x) =>
      x &&
      typeof x.lemma === 'string' &&
      typeof x.chillSentence === 'string' &&
      typeof x.sharpSentence === 'string' &&
      typeof x.l2Rephrase === 'string' &&
      Array.isArray(x.synonymDistractors) &&
      x.synonymDistractors.length >= 2 &&
      typeof x.l1Hebrew === 'string'
  );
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
    for (const e of existing) doneLemmas.add(e.lemma.toLowerCase());
  }

  const remaining = targets.filter((t) => !doneLemmas.has(t.lemma.toLowerCase()));
  console.log(
    `Found ${doneLemmas.size} existing entries; ${remaining.length} lemmas left to generate.`
  );

  for (let i = 0; i < remaining.length; i += BATCH_SIZE) {
    const batch = remaining.slice(i, i + BATCH_SIZE);
    const prompt = `Generate learning entries for these 10 English lemmas:
${JSON.stringify(batch)}

For each item, return an object with:
- "lemma": exact input lemma
- "level": integer 1-10 from input
- "chillSentence": crisp 9-13 word everyday sentence using the lemma verbatim
- "sharpSentence": clear 12-18 word science/tech/academic sentence using the lemma verbatim
- "l2Rephrase": concise plain-English meaning (4-8 words)
- "synonymDistractors": array of 2 plausible but wrong short English meanings
- "l1Hebrew": accurate Hebrew translation

Return strictly a JSON array.`;

    try {
      const raw = await callLLM(prompt);
      const entries = parseArray(raw);
      for (const entry of entries) {
        const lvl = Math.min(10, Math.max(1, Math.round(Number(entry.level) || 5)));
        const list = packsByLevel.get(lvl) || [];
        if (!list.some((x) => x.lemma.toLowerCase() === entry.lemma.toLowerCase())) {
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
    } catch (err) {
      console.error(`Batch ${i} failed:`, err);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
