import type {
  AcademicCardContent,
  AcadexSettings,
  CandidateCard,
  MicroStory,
  PlayMood,
} from '../types';

interface LLMEnrichmentItem {
  id: string;
  targetChunk: string;
  l2Rephrase: string;
  l1Translation: string;
}

interface GeneratedSentenceItem {
  sentence: string;
  targetChunk: string;
  targetLemma: string;
  l2Rephrase: string;
  l1Translation: string;
  distractors?: string[];
  kind?: 'chunk' | 'synonym';
}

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

function buildEnrichmentPrompt(candidates: CandidateCard[], targetL1: string): string {
  const payload = candidates.map((c) => ({
    id: c.id,
    sentence: c.sentence,
    hintTokens: c.detectedTokens,
  }));

  return `You are an expert Second Language Acquisition (SLA) editor for advanced academic reading.
Given these pre-filtered i+1 academic sentences, identify the single highest-utility academic word or multi-word lexical chunk in each sentence (avoiding rare proper nouns or formulas) and produce:
1. "targetChunk": exact substring from the sentence (1 to 4 words, e.g. "tractable approximation", "yields", "accounts for", "alleviate bottlenecks").
2. "l2Rephrase": clear, natural plain-English (B1/B2) contextual explanation of what the targetChunk means in this sentence. Keep the user thinking in English.
3. "l1Translation": accurate, domain-aware ${targetL1} translation of targetChunk in this technical context.

Return strictly a JSON array of objects with keys: "id", "targetChunk", "l2Rephrase", "l1Translation".

Input sentences:
${JSON.stringify(payload, null, 2)}`;
}

async function callGemini(prompt: string, settings: AcadexSettings): Promise<string> {
  const model = settings.modelId.trim() || 'gemini-3.5-flash-lite';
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

export async function enrichCandidatesWithLLM(
  candidates: CandidateCard[],
  settings: AcadexSettings
): Promise<CandidateCard[]> {
  if (!settings.apiKey.trim() || candidates.length === 0) {
    return candidates;
  }

  const prompt = buildEnrichmentPrompt(candidates, settings.targetL1 || 'Hebrew');
  const rawResponse =
    settings.provider === 'gemini'
      ? await callGemini(prompt, settings)
      : await callOpenAICompatible(prompt, settings);

  const parsed = parseJsonPayload(rawResponse);
  const items: LLMEnrichmentItem[] = Array.isArray(parsed)
    ? parsed
    : Array.isArray((parsed as { items?: LLMEnrichmentItem[] })?.items)
      ? (parsed as { items: LLMEnrichmentItem[] }).items
      : Array.isArray((parsed as { cards?: LLMEnrichmentItem[] })?.cards)
        ? (parsed as { cards: LLMEnrichmentItem[] }).cards
        : [];

  const byId = new Map(items.map((item) => [item.id, item]));

  return candidates.map((cand) => {
    const match = byId.get(cand.id);
    if (!match || !match.targetChunk || !match.l2Rephrase) {
      return cand;
    }
    return {
      ...cand,
      targetChunk: match.targetChunk.trim(),
      l2Rephrase: match.l2Rephrase.trim(),
      l1Translation: (match.l1Translation || cand.l1Translation).trim(),
      enriched: true,
    };
  });
}

/**
 * Generates 10 fresh custom sentences tailored to userLevel and Mood when BYOK API key is configured.
 */
export async function generateFreshSentencesWithLLM(params: {
  userLevel: number;
  mood: PlayMood;
  knownWords: Set<string>;
  settings: AcadexSettings;
}): Promise<AcademicCardContent[]> {
  const { userLevel, mood, knownWords, settings } = params;
  if (!settings.apiKey.trim()) {
    throw new Error('Configure a BYOK API key in Settings first.');
  }

  const skipSample = [...knownWords].slice(0, 40).join(', ');
  const styleDesc =
    mood === 'chill'
      ? 'crisp, witty, 9-14 word everyday fluency sentences about travel, food, tech, habits, or psychology (NGSL Band 2-3 vocabulary)'
      : 'sharp, readable 12-20 word academic/scientific sentences (NAWL / technical vocabulary across physics, biology, CS, economics)';

  const prompt = `Generate 10 fresh English learning cards for an intermediate-to-advanced learner at difficulty level ${userLevel}/10.
Style: ${styleDesc}.
Avoid these already-known words as target words: [${skipSample}].

Return strictly a JSON array of 10 objects, alternating "kind": "chunk" and "kind": "synonym":
- "sentence": natural English sentence containing targetChunk verbatim
- "targetChunk": 1-3 word target phrase from sentence
- "targetLemma": lowercase base lemma
- "l2Rephrase": concise plain-English meaning (4-10 words)
- "l1Translation": accurate ${settings.targetL1 || 'Hebrew'} translation
- "kind": "chunk" or "synonym"
- "distractors": (required for "synonym") array of 2 plausible but incorrect plain-English short meanings`;

  const raw =
    settings.provider === 'gemini'
      ? await callGemini(prompt, settings)
      : await callOpenAICompatible(prompt, settings);

  const parsed = parseJsonPayload(raw);
  const items: GeneratedSentenceItem[] = Array.isArray(parsed)
    ? parsed
    : Array.isArray((parsed as { cards?: GeneratedSentenceItem[] })?.cards)
      ? (parsed as { cards: GeneratedSentenceItem[] }).cards
      : [];

  const stamp = Date.now().toString(36);
  return items
    .filter((i) => i && i.sentence && i.targetChunk && i.l2Rephrase)
    .slice(0, 10)
    .map((item, idx) => {
      const isSynonym =
        item.kind === 'synonym' && Array.isArray(item.distractors) && item.distractors.length >= 2;
      return {
        id: `ai-${stamp}-${idx}`,
        kind: isSynonym ? 'synonym' : 'chunk',
        track: mood === 'chill' ? 'ngsl' : 'nawl',
        difficultyLevel: userLevel,
        sourceTag: mood === 'chill' ? 'AI Fresh · Chill' : 'AI Fresh · Sharp',
        sentence: item.sentence.trim(),
        targetChunk: item.targetChunk.trim(),
        targetLemma: (item.targetLemma || item.targetChunk).toLowerCase().trim(),
        l2Rephrase: item.l2Rephrase.trim(),
        l1Translation: (item.l1Translation || '').trim(),
        synonymOptions: isSynonym
          ? [
              { text: item.l2Rephrase.trim(), isCorrect: true },
              { text: item.distractors![0].trim(), isCorrect: false },
              { text: item.distractors![1].trim(), isCorrect: false },
            ].sort(() => (idx % 2 === 0 ? 1 : -1))
          : undefined,
      };
    });
}

/**
 * Optionally generates a custom 3-sentence micro-story weaving in words the user
 * just practiced during their 10-card Sprint.
 */
export async function generateSprintStoryWithLLM(params: {
  practicedWords: string[];
  userLevel: number;
  settings: AcadexSettings;
}): Promise<MicroStory | null> {
  const { practicedWords, userLevel, settings } = params;
  if (!settings.apiKey.trim() || practicedWords.length === 0) return null;

  const words = [...new Set(practicedWords)].slice(0, 3);
  const prompt = `Write a cohesive, engaging 3-sentence micro-story (total ~45-60 words) at difficulty level ${userLevel}/10 that naturally uses ALL of these English words verbatim: ${words.join(', ')}.
Return strictly valid JSON: {"title": "2-3 word title", "sentences": ["Sentence 1.", "Sentence 2.", "Sentence 3."]}`;

  const raw =
    settings.provider === 'gemini'
      ? await callGemini(prompt, settings)
      : await callOpenAICompatible(prompt, settings);

  const parsed = parseJsonPayload(raw) as { title?: string; sentences?: string[] };
  if (!parsed || !Array.isArray(parsed.sentences) || parsed.sentences.length < 3) {
    return null;
  }

  return {
    id: `ai-story-${Date.now().toString(36)}`,
    title: (parsed.title || 'Sprint Story').trim(),
    targetWords: words,
    minLevel: Math.max(1, userLevel - 1),
    maxLevel: Math.min(10, userLevel + 1),
    sentences: [
      String(parsed.sentences[0]).trim(),
      String(parsed.sentences[1]).trim(),
      String(parsed.sentences[2]).trim(),
    ],
  };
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
