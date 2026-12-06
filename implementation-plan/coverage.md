# Coverage and verification

Generated from authored planning registers and the current source files. These counts establish traceability, not factual support, profitability or a working application.

| Scope | Count | Treatment |
|---|---:|---|
| Workflow stages | 15 | Each has a dedicated plan |
| W-question requirements | 236 | Each has source status, already-answered summary and implementation/unanswered disposition |
| Operational stage-card checks | 118 | One-to-one source check → concrete implementation |
| Q-answer inventory | 1006 | Structural inventory only; not a fresh semantic audit of every answer |
| Policy parameters | 29 | Every parameter mapped to a decision and owner; all remain unset |
| Open implementation decisions | 40 | Question, proposed answer, role, gate and closure evidence |
| Planned acceptance scenarios | 40 | Future application validation obligations |

## Source-answer disposition

| Status | Questions |
|---|---:|
| Answered | 43 |
| Partial | 88 |
| Conflict | 46 |
| Open | 27 |
| Reference | 32 |

`Answered` means a useful source principle exists, not that software is built. All requirement implementation statuses remain `PLANNED_NOT_BUILT`. All account policy values remain null.

## Delayed-EP extension — 9 November 2026

The [delayed-EP plan](delayed-ep/README.md) adds 60 individually answered planning questions, 32 planned acceptance scenarios, 12 open decisions, a proposed research profile, all 15 stage mappings and all 29 policy mappings. These extension counts are separate from the original workflow/shared counts above. The [question map](delayed-ep/question-map.json) records source W references, current answers, remaining evidence and acceptance/decision links. Its profile remains unvalidated with execution disabled.

## Rebuild and verify

Run from the repository root with Python 3.9+; the planning tools use only the standard library.

```sh
python3 -I implementation-plan/tools/build_plan.py --check
python3 -I implementation-plan/tools/validate_plan.py
python3 -I workflow/build/assemble.py --check
```

Edit `registers/question-analysis.tsv` and `registers/stage-plans.json` for authored stage content. `build_plan.py --write` renders stage documents, regenerates source/answer inventories and refreshes this report. Inspect source drift before writing: a rebuild updates hashes but does not itself mean changed source claims were reviewed. Edit global documents and decision/policy JSON deliberately; do not interpret a documentation rebuild as policy adoption. Delayed-EP documents, research profile and question map are authored separately; maintain the map when its questions change.

The validator checks exact W/checklist/parameter coverage, unique IDs, required content, known decision/test/work-package references, source hashes, current generated files and local Markdown links/anchors. It also checks delayed question/scenario/decision traceability, stage/policy mappings and planning-only profile invariants. It does not fetch every external link, compare every prose formula with JSON or prove that citations substantiate claims.

Verification results for this pass are recorded in [verification.md](verification.md). No strategy backtest, vendor benchmark, financial-extraction evaluation, broker integration or live execution test was performed.

## Source enrichment — 9 November 2026

The [Hindi source review](delayed-ep/08-hindi-transcript-review.md) adds 30 exact-span claims against all 43 paragraphs of the supplied transcript. The [Stockbee notes](delayed-ep/09-stockbee-source-notes.md) cover four requested posts, three retrieved automatic-caption sets and nine visually inspected scanner screenshots. The [Indian adaptation](delayed-ep/10-indian-market-adaptation.md) adds 12 planned source/India scenarios.

The new sources prioritize post-reaction continuation/pullback research, not a mandatory quiet initial reaction. The earlier numeric DR profile remains a comparator; the separate source-informed draft explicitly retains unresolved rules and cannot compile for execution. All 60 questions have latest-source assessments/references. The validator checks local source hashes, caption/paragraph integrity, claim spans, source-update references and disabled/incomplete draft state. It does not validate economic claims or certify caption accuracy.

## Additional TradeTM workshop — 9 November 2026

The [earnings-masterclass notes](delayed-ep/11-tradetm-earnings-masterclass.md) cover the additional user-linked video `oE3m5JR-9T0`: one 86:40 source with 1,116 English and 1,116 Hindi caption segments, 18 timestamped observations and 8 planned implementation cases. Its Day-0 replay informs shared controls without silently replacing the delayed daily profile. The additional-video manifest, caption hashes, observation windows, question/decision/case references and notes are validated locally. Track labels and source statistics are not independently certified.

## Selection and risk lessons — 9 November 2026

The [stock-selection notes](delayed-ep/12-tradetm-stock-selection.md) add 965 English and 965 Hindi caption segments, 20 timed observations and 10 planned cases. The [risk/returns/sizing audit](delayed-ep/13-tradetm-risk-returns-sizing.md) adds 792 English automatic-caption segments, 16 timed observations and 12 planned cases; no original Hindi track was available.

At the selection/risk checkpoint, the additional-video registry covered three TradeTM lessons with 54 observations and 30 planned cases in total. Exact persistence/ranking rules, economic results and source spreadsheets remain unverified. Generic stock selection does not establish an earnings catalyst, and utilization/leverage goals are not account settings. The shared source-informed draft remains incomplete with execution disabled.

## Bar-by-bar replay — 9 November 2026

The [multi-session replay notes](delayed-ep/14-tradetm-bar-by-bar-replay.md) add the requested video `15U7i2wwQlI`: 857 English and 857 Hindi caption segments, 20 timed observations and 12 planned cases. Source review adds anticipation/confirmation, inactivity, fresh-demand and retry questions; it does not supply a complete scanner or daily entry policy. An official NSE circular separately verifies the Sunday Budget session used as a proposed calendar fixture.

At the replay checkpoint, the additional-video registry covered four TradeTM lessons: 3,730 English and 2,938 Hindi segments, 74 observations and 42 planned cases. Fifty-six delayed-EP questions link to the replay observations. All four lessons share source lineage; neither caption integrity nor a selected historical winner validates comparative expectancy. Actual account values remain unset and execution is disabled.

## Personalized system review — 9 November 2026

The [personalized trading-system review](delayed-ep/15-tradetm-personalized-system.md) adds requested video `uAL_mrz95z4`: a 2:30:29 session with 1,882 Hindi caption segments, 36 timed observations and 18 planned cases. All 60 delayed-EP questions link to relevant observations. No original English caption track was listed; a YouTube translation request failed with IpBlocked, and the failure is retained rather than inventing an English transcript. The full available Hindi text was reviewed using a romanized reading aid with original-script checks of critical passages.

At the personalized-system checkpoint, the additional-video registry covered five TradeTM sources: 3,730 English and 4,820 Hindi segments, 110 observations and 60 planned cases. Validation checks each observation against its declared caption file and supports a Hindi primary track while preserving earlier English/bilingual checks. Failed translation evidence is hashed and linked. The new review specifies readiness handoffs, watchlist reconciliation, joint sizing, management-tranche and calendar/feedback obligations; personal risk/return goals remain source examples. Exact daily strategy fields and actual account settings remain unset; no live automation or orders were activated.

## Exit rules and anchor timing — 9 November 2026

The [exit-rules review](delayed-ep/16-tradetm-exit-rules-and-discretion.md) adds requested video `DvJdxlD6VOo`: 572 Hindi automatic-caption segments, 18 observations and 10 planned cases, linked to 46 delayed questions. English was not retrieved; no translation is represented as available. The [anchor/entry review](delayed-ep/17-tradetm-anchors-and-entry-timing.md) adds requested video `dasgSFjHIFI`: 1,150 English and 1,150 Hindi caption segments, 28 observations and 14 planned cases, linked to all 60 delayed questions. Source review clarifies that delayed opportunities can begin next session, while exact eligibility/structure/clock rules remain open.

The additional-video registry now covers seven TradeTM sources: 4,880 English and 6,542 Hindi segments, 156 timed observations and 84 planned cases. The new cases cover bounded management review, truthful exit/re-entry accounting, resting-order requalification, attended/unattended execution and higher-timeframe lookahead. Official broker and TradingView documentation was consulted for capability/clock boundaries. Source narratives, calibrated probabilities, exact chart/fill identities and comparative profitability remain unverified; all account settings remain unset and execution disabled.

## Opening EP execution review — 15 November 2026

The [opening-execution review](delayed-ep/19-tradetm-opening-ep-execution.md) adds requested video `1Li8jtUP6VI`: a 54:50 TradeTM replay discussion published 13 November, with 654 English and 654 Hindi caption segments, 24 timed observations, 12 planned cases and six proposed untested research questions. Fifty-one delayed-EP questions link to relevant evidence. English was read in full, with critical Hindi spot-checks; audio/charts, actual replay dates, prices, fills and historical bands remain unverified. Raw final-caption timing exceeds metadata by 1.599 seconds and is preserved.

The registry now covers eight TradeTM lessons: 5,534 English and 7,196 Hindi segments, 180 timed observations and 96 planned cases. The latest source distinguishes momentum strength, executable entry location and finite attention; it raises circuit-headroom, trend/holding-fit, trail/add and late-entry questions. Its opening-minute examples do not become delayed daily defaults. Both researcher versions retain the existing-rules-first loop and complete logs; source proposals are not measured improvements. The executable pilot, actual account settings and disabled-execution state are unchanged.
