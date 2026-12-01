# Language review of migrated packs

Separate from conversion. Conversion counts live in docs/PACK_MIGRATION.md. This file tracks grammar and phrase/frame quality.

## Tools
- `node scripts/auditBatches.mjs [first] [last]`: heuristic scan (a/an, repeated words, lowercase start, noun-phrase leads). Flags are leads, not verdicts.
- `node scripts/dumpBatches.mjs first last`: compact dump of every substituted sentence for reading.
- `python3 scripts/applyLanguageFixes.py`: applies the reviewed fixes below to scripts/packBatchN.json. The batch JSON is now the source of truth for fixed words; the scripts/authoring/bNN.py files are history for them. After running it: `git checkout public/packs`, re-apply batches 1..N in order.
- Regression test: src/engine/__tests__/packLanguage.test.ts (a/an, repeated words, capital start, bare noun phrases after verbs or prepositions such as "studies study of").

## Counts (updated each checkpoint)
- Converted: see PACK_MIGRATION.md.
- Heuristic-scanned: all authored batches (1 to current).
- Read in full in the review pass: batches 1 to 121. Phrase rewrites (short natural everyday phrases) done for 16 to 85 and 96 to 115 (REWRITE dict in scripts/applyPairRewrites.py); 86 to 95 sampled and kept; 116 to 121 reviewed at authoring. Final re-read of new batches (122+) follows conversion.
- Authored and checked under the stricter rules (not yet a separate review read): batches 84 to 105.

## Known mismatch patterns
1. a/an before the phrase when the phrase starts with a different sound (Upgrade fixes this at runtime, but the Meaning pair text did not). Fixed in b10, b12, b17.
2. Noun phrase such as "study of X" or "ability to X" used in a verb or preposition slot without a determiner ("studies study of ..."). Fixed in b47, b77, b79, b84, b87, b89, b90, b94 to b96, b98 to b100, b102, b104.
3. Duplicated words after substitution ("How how can you you", "strong strong"). Fixed in b14 and b98.
4. Frame mismatch where the phrase needs "to" or "of" the original sentence lacks. Checked by reading; fixed case by case.

## Fixed words
eliminate (b9), consult (b9), pour (b11), trap (b12), activate (b13), translate (b15), accurate (b10), awful (b10), extensive (b10), extraordinary (b10), nervous (b10), radical (b10), creative (b12), digital (b12), honest (b12), inner (b12), dare (b14), arbitrary (b17), humor (b47), philosophy (b77), efficiency (b79), formation (b84), participation (b87), biology (b89), chemistry (b89), anthropology (b90), archaeology (b90), ecology (b94), enforcement (b95), fertility (b96), genetics (b98), impact (b98), inclusion (b99), linguistics (b99), mobility (b100), morality (b100), physics (b102), reproduction (b104), separation (b104)

## Still open
- Batches 4 to 83 not yet read in full. Heuristic flags remaining are person phrases ("the person who ...") that read correctly but are wordy.

## Defect found and fixed: target word left inside Meaning paraphrases (batches 16 to 34)
- In batches 16 to 34, 730 Meaning pair texts (pair[0], rarely pair[1]) still contained the target word itself, so the "paraphrase" was identical to the sentence. Found while reading batch 17.
- Fixed with scripts/fixTargetInPairs.py (replaces the word with that sentence's everyday phrase, repairs a/an), plus manual fixes for bread (b28), mood (b33, now "frame of mind") and owe (b34).
- Regression test added in packLanguage.test.ts: no paraphrase may contain its own target word. It passes for all 111 batches.
- Batches 16 to 34 should still be read again in their corrected form (the per-sentence everyday phrases for some words carry context words, so check the substituted text reads well).
- Paraphrase hand fixes live in scripts/applyPairFixes.py (batches 16 to 19 done: adverb word order such as "bit by bit", "at first", "all the time"). Run it after fixTargetInPairs.py, then re-apply batches. Batches 16 to 34 are all re-read.
- Second defect class (batches 27 to 29, probably also 30 to 34): concrete nouns whose everyday phrase was a long definition ("farm bird", "sweet crystals", "beach grains") produced broken text in both Meaning and Upgrade ("a clock tall narrow building", "Too much sweet crystals is bad"). scripts/applyPairRewrites.py replaces the everyday phrase per sentence and rebuilds the paraphrase. 96 words fixed in b27 to b38. Order when rebuilding: applyLanguageFixes.py, fixTargetInPairs.py, applyPairFixes.py, applyPairRewrites.py, then re-apply batches 1..N.
- Batches 36 onward use the full plain meaning as the everyday phrase for many simple nouns and verbs ("big old stone building where a king lived"), which breaks both games. 745 entries across the migration have a 4+ word everyday phrase; most of those from batch 36 to about 60 need a short natural phrase. Rewriting them in order with scripts/applyPairRewrites.py (b35 to b38 done).

## Final re-read of batches 122 to 156 (after full conversion)
- Batches 122 to 133 re-read in their substituted form. Fixed in authoring files (scripts/authoring/bNNN.py, then regenerated): excess, confusion, transportation (b122 to b127), supplement, probability, random (b128), summarize (b129), biological, institutional, structural, theoretical (b130), offense, density (b131), registration, listener (b132), determination (b133).
- Batches 134 to 141 re-read and fixed: pregnancy, suspend, pace (b134, b135), nowhere (b136), dissection, conduction (b137), gram, liter, genetically, ecological (b138), infectious, intensive (b139), physically, positively, traditionally (b140), statistically (b141).
- Batches 142 to 149 re-read and fixed: absorption, displacement (b142), conceptual, conditional (b143), consequently (b146), dimensional, differentiation (b148).
- Batches 150 to 156 re-read and fixed: whichever, thereby, onwards (b152), damn (b153), morphology (b155), pi, pre, semi, sub, suicide (b156). The re-read of batches 122 to 156 is complete.
