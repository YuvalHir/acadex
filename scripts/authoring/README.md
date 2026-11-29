# Pack authoring helpers

Workflow for converting a legacy word to the new pack schema (Phase 7).

1. Copy a template (b40.py) and edit the word list. Each row is
   (word, everyday phrase, hebrew, plain meaning, decoys, [3 x (sentence with {target}, per-sentence everyday, flipped sentence)]).
2. mk2.py `build(W, out)` writes scripts/packBatchN.json. Paths in the b*.py files point at that location, and mk2 is imported from /tmp or from this folder.
3. `node scripts/applyPackBatch.mjs scripts/packBatchN.json` applies it. To re-apply after a fix, `git checkout public/packs` then re-run every batch in order.
4. Rules: same written form of the target in all 3 sentences; the everyday phrase must fit the slot grammatically (a/an, verb agreement, word order); everyday must not contain the target as a substring; Hebrew in Hebrew script; adjectives in predicate position; nouns use a definition phrase starting with a consonant after "a"; read every substituted sentence before commit.
5. Run tsc, vitest, build, `node scripts/packStatus.mjs`; set the test minimum in src/engine/__tests__/wordEngine.test.ts to the real migrated count; update docs/pack-pending.txt for dropped words.
