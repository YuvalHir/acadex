# Acadex

**Acadex** is an open-source, 100% client-side, mobile-first Progressive Web App (PWA) for intermediate-to-advanced learners who want to read academic and technical English (Physics, Aerospace Engineering, Biology, Computer Science) fluently without cognitive overload.

---

## Core SLA Methodology

1. **Eliminate Dual Cognitive Load:** Academic papers fail readers when decoding unfamiliar syntax/connectors competes with learning complex domain concepts. Acadex isolates and trains the *academic language layer* separately.
2. **i+1 Comprehensible Input & Sentence Mining:** Rather than drilling isolated flashcards, Acadex cleans pasted articles/PDFs (stripping LaTeX math, citations, and broken line wraps) and selects real sentences containing **1–2 unknown academic words (NAWL)** while filtering out general English (**NGSL**) and words you already know (`known_words`).
3. **Logic-Cloze for Academic Connectors (Zero-LLM):** High-speed reading depends on automatic recognition of logical discourse markers (*whereas, albeit, hence, moreover, consequently, given that*). Acadex masks connectors locally against a structured dictionary of 78 connectors across 6 logical categories (`contrast`, `cause_effect`, `addition`, `condition_assumption`, `concession`, `clarification_emphasis`) and presents 3 choices from *distinct* categories.
4. **Graduated Reveal (L2 → L1):**
   - **Tap 1 (L2 Thinking):** Reveals a plain-English (B1/B2) contextual rephrase to keep your brain in English.
   - **Tap 2 (L1 Fallback):** Reveals a domain-accurate Hebrew (or custom L1) contextual translation only if needed.
5. **FSRS Spaced Repetition:** Powered by [`ts-fsrs`](https://github.com/open-spaced-repetition/ts-fsrs) with bottom thumb-zone rating controls (`Again`, `Hard`, `Good`, `Easy`) and keyboard shortcuts (`Space`, `1-4`).

---

## Architecture & BYOK Model

- **100% Client-Side & Zero-Cost Hosting:** Static Vite + React + TypeScript + Tailwind CSS bundle with `localStorage` persistence and JSON Export/Import backup (protecting against iOS Safari 7-day eviction and enabling desktop-to-mobile sync).
- **Bring Your Own Key (BYOK):** API keys are stored strictly in your browser's `localStorage` and sent directly from your device to:
  - **Google Gemini REST API** (customizable Model ID)
  - **OpenAI-Compatible APIs** (custom Base URL + Model ID for Groq, OpenRouter, OpenAI, or local Ollama)
- **Graceful Zero-Key Mode:** Logic-Cloze generation and all three built-in **Topic Starter Packs** (*Aerospace & Physics*, *Biology & Medicine*, *Computer Science & AI*) work completely offline with zero API key.

---

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm test         # Run Vitest unit tests
npm run build    # Type-check and build production bundle to dist/
```

### Cloudflare Workers Builds & CI

- **Auto-Deploy:** Connected via **Cloudflare Workers Builds** on pushes to `main` (`wrangler.jsonc` static assets from `dist/`):
  - **Build command:** `npm run build`
  - **Deploy command:** `npx wrangler deploy`
- **GitHub Actions CI:** `.github/workflows/deploy.yml` runs `npm test` and `npm run build` on every push and pull request.

---

## Open-Source Datasets & Attribution

- **New General Service List (NGSL)** and **New Academic Word List (NAWL)** by **Charles Browne, Brent Culligan, and Joseph Phillips** ([newgeneralservicelist.com](https://www.newgeneralservicelist.com/)), used under the **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)** license.
- Machine-readable NGSL/NAWL JSON word-family format adapted from [`lpmi-13/machine_readable_wordlists`](https://github.com/lpmi-13/machine_readable_wordlists) (CC BY-SA 4.0).
- Application source code is licensed under the **MIT License** (see [`LICENSE`](./LICENSE)).
