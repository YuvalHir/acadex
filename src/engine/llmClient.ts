import { findTarget } from './wordEngine';
import { normalizeTargetWord } from './adaptiveEngine';
import type { AcadexSettings, CandidateCard, TrueMeaningPair } from '../types';

function stripMarkdownFences(raw: string): string {
  const trimmed = raw.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenceMatch ? fenceMatch[1].trim() : trimmed;
}

function parseJsonPayload(raw: string): unknown {
  const cleaned = stripMarkdownFences(raw);
  try {
    return JSON.parse(cleaned);
  } catch {
    const startArr = cleaned.indexOf('[');
    const endArr = cleaned.lastIndexOf(']');
    if (startArr !== -1 && endArr > startArr) {
      return JSON.parse(cleaned.slice(startArr, endArr + 1));
    }
    const startObj = cleaned.indexOf('{');
    const endObj = cleaned.lastIndexOf('}');
    if (startObj !== -1 && endObj > startObj) {
      return JSON.parse(cleaned.slice(startObj, endObj + 1));
    }
    throw new Error('Could not parse JSON response from LLM.');
  }
}

/** One extracted item, exactly as the LLM must return it. */
export interface LLMWordItem {
  word: string;
  difficulty: number;
  sentences: string[];
  plainMeaning: string;
  trueMeaningPair: TrueMeaningPair;
  /** One pair per sentence, aligned by index (index 0 equals trueMeaningPair). */
  trueMeaningPairs?: TrueMeaningPair[];
  /** Two same-form, wrong-meaning alternatives for the Upgrade game. */
  decoys?: string[];
  hebrew: string;
  /** Optional extra: everyday phrase for the Upgrade game. */
  everyday?: string;
}

export const DEFAULT_LLM_MODEL_HINT = 'gemini-3.5-flash-lite';

export function buildWordExtractionPrompt(text: string, targetL1: string): string {
  const excerpt = text.length > 14000 ? text.slice(0, 14000) : text;
  return `You are an expert academic-English editor. From the TEXT below pick 15-20 high-utility ACADEMIC VERBS, COLLOCATIONS and CONNECTORS (single words or short chunks of up to 3 words) that a strong B2 learner should own. Skip proper nouns, formulas and very common words.

For every item return one JSON object with exactly these keys:
- "word": the target exactly as written in sentences[0] (lowercase).
- "difficulty": integer 1-10 (5 = B1, 7 = B2/C1, 9 = C2).
- "sentences": array of exactly 3 sentences, each containing "word" in the same written form. sentences[0] MUST be copied verbatim from the TEXT. sentences[1] and sentences[2] are NEW natural sentences you write, in different contexts.
- "plainMeaning": plain-English meaning plus one everyday synonym (e.g. "to make something less severe; ease").
- "trueMeaningPair": {"correct": a paraphrase of sentences[0] that keeps its logic, "flippedLogic": a paraphrase that sounds similar but reverses the logic}.
- "trueMeaningPairs": array of exactly 3 such {"correct","flippedLogic"} objects, one per sentence, in the same order as "sentences" (item 0 equals trueMeaningPair).
- "decoys": array of exactly 2 words or phrases of the SAME grammatical form as "word" that fit grammatically in the same slot of every sentence but have a clearly different meaning.
- "hebrew": accurate ${targetL1 || 'Hebrew'} translation of "word".
- "everyday": a plain everyday phrase that could replace "word" in sentences[0].

Return strictly a JSON array. No markdown.

TEXT:
${excerpt}`;
}

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : '';
}

/** Validates the LLM response. Invalid items are dropped, never guessed. */
export function parseWordItems(raw: unknown, sourceText?: string): LLMWordItem[] {
  const squash = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const source = sourceText ? squash(sourceText) : null;
  const list: unknown[] = Array.isArray(raw)
    ? raw
    : Array.isArray((raw as { items?: unknown[] })?.items)
      ? (raw as { items: unknown[] }).items
      : Array.isArray((raw as { words?: unknown[] })?.words)
        ? (raw as { words: unknown[] }).words
        : [];
  const out: LLMWordItem[] = [];
  const seen = new Set<string>();
  for (const entry of list) {
    const o = entry as Record<string, unknown> | null;
    if (!o || typeof o !== 'object') continue;
    const word = str(o.word).toLowerCase();
    const sentences = Array.isArray(o.sentences) ? o.sentences.map(str).filter(Boolean) : [];
    const plainMeaning = str(o.plainMeaning);
    const pair = o.trueMeaningPair as Record<string, unknown> | undefined;
    const correct = str(pair?.correct);
    const flippedLogic = str(pair?.flippedLogic);
    const diff = Number(o.difficulty);
    if (!word || sentences.length < 3 || !plainMeaning || !correct || !flippedLogic) continue;
    if (!Number.isFinite(diff)) continue;
    // Every sentence must contain the word, or the games cannot mask it.
    if (!sentences.slice(0, 3).every((s) => findTarget(s, word, true))) continue;
    // sentences[0] must be the learner's own text, not a model invention.
    if (source !== null && !source.includes(squash(sentences[0]))) continue;
    if (seen.has(word)) continue;
    seen.add(word);
    const everyday = str(o.everyday);
    let trueMeaningPairs: TrueMeaningPair[] | undefined;
    if (Array.isArray(o.trueMeaningPairs) && o.trueMeaningPairs.length >= 3) {
      const ps = o.trueMeaningPairs.slice(0, 3).map((x) => {
        const r = x as Record<string, unknown> | null;
        return { correct: str(r?.correct), flippedLogic: str(r?.flippedLogic) };
      });
      if (ps.every((x) => x.correct && x.flippedLogic)) trueMeaningPairs = ps;
    }
    const decoyList = Array.isArray(o.decoys)
      ? o.decoys.map((d) => str(d).toLowerCase()).filter((d, i, a) => d && d !== word && a.indexOf(d) === i)
      : [];
    out.push({
      word,
      difficulty: Math.min(10, Math.max(1, Math.round(diff))),
      sentences: sentences.slice(0, 3),
      plainMeaning,
      trueMeaningPair: { correct, flippedLogic },
      trueMeaningPairs: trueMeaningPairs ?? undefined,
      decoys: decoyList.length >= 2 ? decoyList.slice(0, 2) : undefined,
      hebrew: str(o.hebrew),
      everyday: everyday && !/\s{2,}/.test(everyday) ? everyday : undefined,
    });
  }
  return out;
}

export function wordItemsToCandidates(
  items: LLMWordItem[],
  sourceTag: string,
  existingKeys: Set<string>,
  knownWords: Set<string>
): CandidateCard[] {
  const stamp = Date.now().toString(36);
  const out: CandidateCard[] = [];
  items.forEach((item, idx) => {
    const lemma = item.word.toLowerCase();
    const key = normalizeTargetWord({ targetLemma: lemma, targetChunk: item.word });
    if (existingKeys.has(key) || knownWords.has(lemma)) return;
    const match = findTarget(item.sentences[0], item.word, true);
    out.push({
      id: `llm-${stamp}-${idx}`,
      kind: 'chunk',
      track: 'nawl',
      sentence: item.sentences[0],
      sentences: item.sentences,
      targetChunk: match ? match.text : item.word,
      targetLemma: lemma,
      l2Rephrase: item.plainMeaning,
      l1Translation: item.hebrew,
      everyday: item.everyday,
      trueMeaningPair: item.trueMeaningPair,
      trueMeaningPairs: item.trueMeaningPairs,
      decoys: item.decoys,
      difficultyLevel: item.difficulty,
      sourceTag,
      isUserMaterial: true,
      enriched: true,
      score: 100,
      detectedTokens: [lemma],
    });
  });
  return out;
}

async function callGemini(prompt: string, settings: AcadexSettings): Promise<string> {
  const model = settings.modelId.trim() || DEFAULT_LLM_MODEL_HINT;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': settings.apiKey.trim(),
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`Gemini API ${res.status}: ${errText.slice(0, 220)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini returned an empty response.');
  }
  return text;
}

async function callOpenAICompatible(prompt: string, settings: AcadexSettings): Promise<string> {
  const baseUrl = (settings.openaiBaseUrl.trim() || 'https://api.openai.com/v1').replace(/\/+$/, '');
  const model = settings.modelId.trim() || 'gpt-4o-mini';

  const res = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${settings.apiKey.trim()}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      messages: [
        {
          role: 'system',
          content: 'You output strictly valid JSON arrays with no markdown wrapping.',
        },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`OpenAI-Compatible API ${res.status}: ${errText.slice(0, 220)}`);
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error('Provider returned an empty response.');
  }
  return text;
}

/** LLM-first extraction: the model reads the text and returns finished word cards. */
export async function extractWordsWithLLM(
  text: string,
  settings: AcadexSettings,
  sourceTag: string,
  existingKeys: Set<string>,
  knownWords: Set<string>
): Promise<CandidateCard[]> {
  if (!settings.apiKey.trim()) throw new Error('No API key configured.');
  const prompt = buildWordExtractionPrompt(text, settings.targetL1 || 'Hebrew');
  const raw =
    settings.provider === 'gemini'
      ? await callGemini(prompt, settings)
      : await callOpenAICompatible(prompt, settings);
  const items = parseWordItems(parseJsonPayload(raw), text);
  return wordItemsToCandidates(items, sourceTag, existingKeys, knownWords);
}

export async function testLLMConnection(
  settings: AcadexSettings
): Promise<{ ok: boolean; latencyMs: number; message: string }> {
  if (!settings.apiKey.trim()) {
    return { ok: false, latencyMs: 0, message: 'Enter an API key first.' };
  }
  const started = performance.now();
  try {
    const probe = 'Reply with valid JSON: {"ok": true}';
    const raw =
      settings.provider === 'gemini'
        ? await callGemini(probe, settings)
        : await callOpenAICompatible(probe, settings);
    const parsed = parseJsonPayload(raw);
    const latencyMs = Math.round(performance.now() - started);
    if (parsed && typeof parsed === 'object') {
      return { ok: true, latencyMs, message: `Connected (${latencyMs}ms)` };
    }
    return { ok: true, latencyMs, message: `Responded (${latencyMs}ms)` };
  } catch (err) {
    const latencyMs = Math.round(performance.now() - started);
    return {
      ok: false,
      latencyMs,
      message: err instanceof Error ? err.message : 'Connection failed.',
    };
  }
}
