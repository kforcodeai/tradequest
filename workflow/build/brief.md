# Brief: EP workflow document (shared by all stage writers)

## Review conventions — 8 November 2026

The [operating guide](../operating-guide.md) applies the existing agent contract to this source walkthrough. Preserve the 236 existing question IDs. Stage cards, inputs, outputs and gates must follow that guide; historical examples stay attributed in the answers. Keep each entry/management variant separate. Do not silently use a source's personal risk percentage, combine source conflicts, or fill missing mandate values. When a source leaves a gap, an explicit procedure or `watch-only` state is better than an arbitrary extra threshold. Proposed numbers remain experiments until a policy version selects and validates them.

Edit the stage sources and front matter, then run the assembler with `--write` and `--check`. It generates both the walkthrough and session checklist; validation failures must leave them unchanged. The regression suite exercises this behaviour. Quotation search is advisory over cleaned text, not a verbatim or attribution certificate. Consult raw captions/audio/chart evidence for unresolved claims and preserve uncertainty.

## What we are building
One document, `/Users/kforcode/Developer/K/EP/workflow/ep-workflow.md`. It walks through the Episodic Pivot (EP) trading workflow **as taught in the TradeTM "Episodic Pivots Masterclass"** (video `ep-masterclass`, slug MC), stage by stage. At each stage it poses the **decision questions a trader (or a trading agent) must answer at that point**, and answers them from the knowledge base, with citations.

Audience: a downstream trading agent and the user (an experienced swing trader / engineer). The agent's goal is to know every granular detail taught in the videos. So answers must be **granular, faithful, and traceable**: exact numbers, prices, times (IST), names, who said it, the example, and the conflict if sources disagree. No vague words ("good volume") unless defined.

The masterclass is the spine. The second video, "EP Unfiltered Deep Dive" (slug DD, same two speakers, 2026-05-15), and the blog notes are **supplements**: use them to add a point the MC lacks, or to flag a disagreement/update. Never let DD silently overwrite MC; say "DD adds…" or "DD differs…".

## Knowledge base (read in this order)
1. `videos/ep-masterclass/overview.md` (read in full), `videos/ep-masterclass/inconsistencies.md` (read in full).
2. `videos/ep-masterclass/notes/partN.md` for the parts your stages use (read them in full; rules are `- P<n>-R<k>:` lines under "Rules & criteria", plus "Numbers & thresholds" tables, case studies, quotes).
3. `videos/ep-masterclass/parts/en-clean/partN.md` — timestamped cleaned English transcript. Use it to check the notes, while preserving translation/caption uncertainty. For disputed wording, numbers or speakers, compare raw captions and original audio/chart evidence; a cleaned transcript match alone is not independent verification.
4. `videos/ep-masterclass/open-questions.md` — garbled/chart-dependent points. Respect `[?]` uncertainty.
5. `videos/ep-unfiltered-deep-dive/overview.md` and `inconsistencies.md`; grep its `notes/partN.md` and `parts/en-clean/partN.md` for your topics.
6. `answers/topic-NN.md` (1,006 existing Q&As, Q001–Q1006) — grep for your topics. Use them (a) to reuse verified facts, and (b) to add cross-references `(see Q818, Q853)`. Do not copy them wholesale; this document is organised by workflow step and must stand on its own. Notably: topics 54–56 are MC replays (Waaree RTL, Persistent/Thyrocare/DCB/3M/Power India, peak day "the 14th"), 58–59 are Chirag's and Anurag's positions, 60 is the database, 61 results reading, 62 results calendar, 63 NSE/BSE mechanics, 64 vocabulary. `answers/india-market-reference.md` holds verified Indian-market mechanics.
7. `guides/answer-guide.md` has the labelling rules; follow them.

All paths are relative to `/Users/kforcode/Developer/K/EP`.

## Stage map (the whole workflow — so you know what other writers cover; stay inside your own stages)
Main flow, in time order:
- **S0. Build and refresh the EP study database** (each results season; MC Part 1)
- **S1. Season and market context: is this a time to trade EPs?**
- **S2. Evening before: process flow B (fundamental → technical → focus list → priority list)** — procedure only; criteria live in S5/S6
- **S3. Pre-open routine (before the gap list settles)** — results sheet, filters, earlier EPs, pre-market orders
- **S4. The 9:08 screen: process flow A (gap → technical → result)** — gap list, gap band, step order, the 7-minute screen
- **S5. Check module: technical context** — invoked from S2 and S4 (neglect, trends, stages, run-up, 20-day window, ATH/void, EMAs, bases, extension)
- **S6. Check module: fundamental read** — invoked from S2 and S4 (earnings chain, QoQ/YoY, one-offs, P/E, seasonality, themes, IPO recency, turnarounds)
- **S7. Prioritise, tile, and form the first bias** — checklist, tiles, dead tiles, margin, RVOL, the 9:20 context, busy-day funnel
- **S8. Choose the objective before entry** — velocity / hybrid / magnitude, bias vs conviction, no mid-trade switching
- **S9. Day-0 entry trigger** — 1-min chart, first-bar-high bid, red first bar, anticipation at 9:15, skip rules, missed is missed
- **S10. Initial stop and position size** — stop placement, ≤2% bracket, rupee stops, 0.5% risk, flat mathematics
- **S11. Day-0 in-trade management** — risk steps, velocity trail, stop-to-cost timing, refined trail after reclaim, pyramiding, multiple positions
- **S12. Carry decision, Days 1–5, and exits** — overnight carry, ideal path, conviction building, case outcomes, the absence of profit targets
- **S13. Follow-through, EP pullbacks, failure resets, re-entry** — the EP "family" of later entries
- **S14. Review, journaling, and practice** — process vs outcome, counting failures, higher-timeframe review, light-day practice

If a point fits two stages, answer it in the stage where the decision is actually made and give a one-line pointer elsewhere (`→ see W10.3`). Don't duplicate long answers.

## Output format (markdown) — follow exactly

Write each stage to its own file: `workflow/build/stages/stage-NN.md` (NN = 00…14). Do not write anywhere else. (The first drafts were written in a session scratchpad and moved here.) Then run `python3 -I workflow/build/assemble.py` to lint, and add `--write` to rebuild `workflow/ep-workflow.md`.

```
## S4. The 9:08 screen: process flow A (gap → technical → result)

**When:** 9:07–9:15 IST on Day 0 (the gap day).
**Taught by:** Chirag (MC Part 1 [~0:19:26](https://www.youtube.com/watch?v=okLjHxgiDqE&t=1166s)–0:25:04; Part 3 [~0:51:24](…)); Anurag (Part 6 [~3:00:32](…)–3:07:44).
**Inputs:** <what the stage consumes, concretely>
**Output:** <what the stage hands to the next stage, concretely>
**Advance if / Reject if:** <the gate, with numbers>

<One-paragraph bottom line for the stage: 2–4 sentences.>

**W4.1. At what time is the gap list read, and how much time does that leave?**
*Taught.* <answer> (MC P1-R24 ~0:21:02; P6-R44 ~3:00:32; see Q305)

**W4.2. …**

### Stage card
- <5–9 terse, checkable lines an agent can run live: condition → action, with numbers>

### Conflicts at this stage
- <each conflict in one or two lines: side A (cite) vs side B (cite); what the KB convention is, if any>

### Not answered by the sources
- <what the stage needs that the videos never give; say what a trader must decide or test, label Default (test) / Your call if you propose something>
```

Rules:
- **Question IDs:** `W<stage>.<n>` (stage number without leading zero: W0.1, W4.12, W13.3). Questions phrased as the trader's decision question at that step, in plain words.
- **Number of questions:** start from the seed questions given in your task (you may rephrase, merge or split them), then **add questions for any granular detail the sources teach at your stages that the seeds miss**: a specific number, a step, a case, a speaker's position, an exception. Typical stage: 12–20 questions. Don't pad; don't drop taught detail.
- **Answers:** lead with the answer, no preamble. 40–150 words; a case walkthrough may run to ~220. Use short sentences, plain words, Indian English spellings, no emoji. Use bullet lists inside an answer only when listing 3+ parallel items.
- **Labels** (italic, first thing in the answer): *Taught* (a source says it; cite) · *Inferred* (your reading of how sources apply; give the basis) · *India fact* (exchange/regulatory mechanics; only if verified in `answers/india-market-reference.md` or `answers/topic-63.md`/`topic-62.md`; never invent a fee, band or regulatory number) · *Default (test)* (proposed starting rule not in sources; concrete; framed as a hypothesis) · *Your call* (depends on trader's mandate). Combine if mixed: *Taught + Inferred*.
- **Citations:** `MC P4-R20 ~1:32:17`, `DD P3-R5 ~0:52:15`, blog IDs `SB-…`/`Q-…`/`WW-…`, existing answers `see Q818`. Every *Taught* claim needs a rule ID or timestamp. Quote short phrases verbatim from en-clean when the wording matters ("missed is missed").
- **Speakers:** name who said it (Chirag, Anurag, Anish, Shubham, Vishwa…). Keep `[?]` on uncertain names/numbers.
- **Day numbering:** KB convention is **Day 0 = the gap day**. Where a speaker said "Day 1" for the gap day, convert and note it once.
- **Conflicts:** never pick a side silently. Use the `inconsistencies.md` items.
- **Gaps:** if the sources never answer a decision the workflow needs, say plainly "Not taught" and give a *Default (test)* procedure or a *Your call* mandate field. Use the existing parameter register; an unknown required execution/risk value prevents a new order. Avoid competing thresholds for the same field across stages.
- Accuracy over volume. Before finishing, re-check every number and price in your stages against the en-clean transcript or the part notes.

## Your final report
Return a short report (under 200 words): files written, number of questions per stage, any source contradictions you found that are **not** already in `inconsistencies.md`, and any claim you could not verify. Don't paste the stage content into the report.
