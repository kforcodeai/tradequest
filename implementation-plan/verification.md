# Verification record

Original planning pass: 8 November 2026. Delayed-EP extension: 9 November 2026. Documentation verification completed successfully; the first table records the original pass at that time.

| Check | Result |
|---|---|
| Planning coverage validator | Passed: 15 stages, 236 W-questions, 118 stage-card checks, 1,006 answer IDs, 29 policy fields, 40 decisions and 40 acceptance scenarios |
| Local Markdown targets and anchors | Passed: 484 local links checked |
| Generated planning artifacts | Passed: all 21 generated artifacts match the authored registers and current source inventory |
| Source manifest | Passed: recorded upstream file hashes match; upstream files were not edited by this planning pass |
| Existing workflow freshness/lint | Passed: 236 questions, 15 stages, zero problems; generated workflow files current |
| Existing workflow regression suite | Passed: 24 tests |

Commands used:

```sh
python3 -I implementation-plan/tools/build_plan.py --check
python3 -I implementation-plan/tools/validate_plan.py
python3 -I workflow/build/assemble.py --check
python3 -I -m unittest discover -s workflow/build -p 'test_*.py' -q
```

Manual review checked the design for information-timing leakage, structural-stop substitution, simultaneous allocation, unknown order submission, partial fills, competing exits, event-budget continuity, close-based execution and source-default conflicts. All policy parameters remain unset; source-answer status is separate from implementation completion.

The checks apply to this planning artifact and existing workflow documentation. No trading application, strategy backtest, broker integration or vendor feed was tested.

## Delayed-EP extension — 9 November 2026

This subsection records the first delayed-plan checkpoint, before the additional Hindi and Stockbee evidence was incorporated. The later source-enrichment checkpoint follows below.

| Check | Result |
|---|---|
| Delayed question traceability | Passed: DEP-Q01–DEP-Q60 have individual answers, current titles/anchors, source W references, already-answered/still-needed fields, decision references and acceptance references |
| Delayed scenarios and decisions | Passed: DT01–DT32 and DP01–DP12 are defined; every DT scenario has question traceability |
| Workflow/account integration | Passed: all 15 stages and all 29 exact policy IDs mapped; source account values unchanged |
| Research profile | Passed documentation invariants: proposed research state, actual account null, execution disabled, no same-close fill, no structural-stop substitution, no enabled undefined add/re-entry/partial/cost-stop branches |
| Current local links | Passed: 536 Markdown links across the complete planning directory, plus the 60 registry answer targets/anchors |
| Generated planning artifacts | Passed: all 21 artifacts current; only the coverage report changed during regeneration |
| Source/freshness | Passed: upstream hashes unchanged; existing workflow reports 236 questions, 15 stages and zero problems |
| Priority consistency | Main README, variant catalogue, roadmap and D11 proposal now prioritize V09 delayed EP; Day-0 and FT/PB/FR remain separate variants |

Commands for the extension:

```sh
python3 -I implementation-plan/tools/build_plan.py --check
python3 -I implementation-plan/tools/validate_plan.py
python3 -I workflow/build/assemble.py --check
```

Manual review checked E0 versus review availability, no-gap ingress, strict classifier boundaries, the five pre-signal base sessions, E0+6/E0+20 eligibility, structural stop/ATR and maximum-fill formulas, tick rounding, synthetic sizing arithmetic, one-opportunity expiry, pre-entry invalidation versus held-position exits, simultaneous sells, overnight/new-result handling and daily-data fill limitations. This is a documentation/design review, not execution of DT strategy tests. The prior 24 workflow regression tests were last run in the original pass; their source files were not modified by this extension.

## Hindi/Stockbee source enrichment — 9 November 2026

| Check | Result |
|---|---|
| Requested Stockbee posts | All four fetched; actual post-body embeds resolved to three distinct videos. The September 2025 article contains scan images, not an embedded lesson |
| Video captions | Retrieved and read English automatic captions: 98 / 199 / 137 segments; source hashes, nonempty chronological segments and metadata checked |
| Scanner screenshots | Nine relevant images inspected at original resolution. Incorporation/IPO distinctions, truncated dates, exact fund-count thresholds and proprietary-list limitations recorded |
| Hindi source | Original 107,027 bytes / 42,419 Unicode characters preserved; all 43 source paragraphs reconstruct the original text |
| Hindi claim evidence | HT01–HT30 each have exact source offsets/excerpt, valid paragraph, current question references and a human-readable review |
| Question updates | All 60 DEP questions retain their original hypothesis answers and now include latest-source assessment and valid update references |
| Source-informed draft | Explicitly incomplete, actual account null, execution disabled, short execution unqualified; no silent quiet-first or legacy exit inheritance |
| Indian adaptation | ST01–ST12 planned cases defined; effective bands/headroom, as-of filings/ownership, metric/unit mapping, short-route separation and shared risk covered |
| Current coverage/link check | Passed: 632 local Markdown links plus registry answer/update targets; original 236 W-questions, 118 checks, 29 policy fields and source hashes remain current |
| Generated artifacts | All 21 planning artifacts current; coverage report regenerated for source enrichment |

Source claims, analytical judgments and proposed Indian implementation choices remain distinct. Captioned projection digits/tickers and embedded video chart levels were not certified. Public captions and the nine scan screenshots were sufficient for the documented notes; the three embedded videos' chart visuals were not inspected. No strategy, broker or live feed test was performed.

## Additional TradeTM video — 9 November 2026

| Check | Result |
|---|---|
| Source identity | Public metadata identifies `oE3m5JR-9T0`, TradeTM, published 31 July 2026, duration 5,200 seconds |
| Retrieval | English and Hindi tracks retrieved, 1,116 chronological nonempty caption segments each; provider marks both non-generated, without independent accuracy certification |
| Public metadata fallback | Single-video collector command completed successfully; public watch metadata resolved the oEmbed rejection for a video with embedding disabled |
| Timing discrepancy | Both tracks' last cue ends at 5,201.199 seconds; raw timing and the approximately 1.199-second metadata discrepancy are retained and checked |
| Review scope | Complete English captions read; selected Hindi passages checked. No independent chart/audio/fill certification |
| Traceability | TM-O01–TM-O18 have checked caption-index/time windows, note anchors, DEP question links, open-decision links and planned-case links |
| Acceptance catalogue | MT01–MT08 defined and referenced; these are planned engine tests, not executed strategy tests |
| Strategy boundaries | Day-0/shared-control evidence explicitly separated from delayed daily rules; same-channel teaching is not independent performance evidence; account settings unchanged |
| Current documentation checks | Passed: 649 local Markdown links, all existing requirement coverage, source hashes and 21 current generated artifacts, plus the additional-video integrity checks |

The synthetic add/average-entry example was reviewed for gross lifetime versus current-mark risk arithmetic. No backtest, portfolio-return validation, broker order, protection trial or live-market execution was performed.

## Stock-selection and risk lessons — 9 November 2026

| Check | Result |
|---|---|
| TM02 source | `Zo6HxwsetgY`, TradeTM, published 11 September 2026; 5,035-second duration; 965 English and 965 Hindi caption segments |
| TM03 source | `xOoG0ua6FBQ`, TradeTM, published 4 September 2026; 2,129-second duration; 792 English automatic-caption segments. No original Hindi track available; provider error retained |
| Review scope | Complete English tracks read for both; selected TM02 Hindi intervals checked for scanner/ranking/terminology ambiguity. No independent audio/chart/spreadsheet/fill certification |
| Timing | TM02 final cues end at 5,034.88 seconds; TM03 at 2,130.48 seconds. Raw timings and differences from metadata duration retained in each track record |
| Source-specific traceability | TS-O01–TS-O20 and RK-O01–RK-O16 map to exact caption-index/time windows, note anchors, questions, decisions and planned cases |
| New case catalogues | SS01–SS10 and RR01–RR12 defined and referenced; these are future implementation obligations, not executed strategy tests |
| Additional-video registry | Three TradeTM sources now contain 2,873 English and 2,081 Hindi segments, 54 observations and 30 planned cases; metadata and caption hashes verified |
| Language/metadata handling | Generic validation supports optional original language tracks and records unavailable tracks explicitly; no translated transcript is mislabeled as an original |
| Plan boundaries | Scanner output does not verify an earnings event; watch classification does not authorize a pyramid; utilization/return/leverage goals do not populate account policy |
| Current documentation checks | Passed: 677 local Markdown links, all original/delayed coverage, 21 current generated artifacts, source/observation integrity and latest source-update targets |

The risk lesson's illustrative non-losing proportion, partial-exit R and heterogeneous-R examples were checked arithmetically. The source indicator formula, discretionary ranker, spreadsheet returns, post-tax projections and profitability remain unverified. Source/metadata checks do not validate a trading strategy. Existing account parameters remain unchanged and execution remains disabled.

## Bar-by-bar replay — 9 November 2026

| Check | Result |
|---|---|
| TM04 source | `15U7i2wwQlI`, TradeTM, published 19 June 2026; 4,282-second duration; 857 English and 857 Hindi caption segments, both provider-labeled non-generated |
| Review scope | Complete English track read; selected Hindi intervals checked for order semantics, market-pressure numbers, pilot confirmation and repeated entries. No independent audio/chart/ticker/filing/fill certification |
| Timing | Both final cues end at 4,282.76 seconds; raw timing and +0.76-second metadata discrepancy preserved |
| Source-specific traceability | [Replay notes](delayed-ep/14-tradetm-bar-by-bar-replay.md): BR-O01–BR-O20 map to exact caption-index/time windows, note anchors, 56 affected questions, decision IDs and BR01–BR12 planned cases |
| Calendar check | [NSE/CMTR/72349](https://nsearchives.nseindia.com/content/circulars/CMTR72349.pdf), dated 16 January 2026, independently confirms a live cash-market session on Sunday, 1 February 2026. It does not verify the video's security, prices or returns |
| Order semantics | [Official Kite order documentation](https://kite.trade/docs/connect/v3/orders/) rechecked: order type, price and trigger are distinct; placement is not execution. No actual broker/account capability test performed |
| Additional-video registry | Four TradeTM sources contain 3,730 English and 2,938 Hindi segments, 74 timed observations and 42 planned cases; metadata/caption hashes and same-channel lineage checked |
| Arithmetic | Equal-risk example: four -1R attempts plus one +5R attempt equals +1R gross before costs; no source-trade or expectancy claim |
| Plan boundaries | Post-reaction V04 priority retained; V05/V06 and minute-entry variants stay separate. Exact daily entry/stop/expiry/management fields remain incomplete; 29 actual account parameters remain unset and execution disabled |
| Current documentation checks | Passed: 691 local Markdown links, full original/delayed coverage, 21 current generated artifacts, source hashes, observation windows and source-update references |

BR01–BR12 are planned implementation obligations, not executed trading-system tests. This pass did not run a strategy backtest, verify comparative anticipation/confirmation profitability, certify institutional/insider identities, place an order or alter upstream workflow sources.

## Personalized-system session — 9 November 2026

| Check | Result |
|---|---|
| TM05 source | `uAL_mrz95z4`, TradeTM, published 5 June 2026; 9,029-second duration; 1,882 Hindi caption segments, provider-labeled non-generated |
| Language availability | Listed tracks were Hindi manual-labeled and Hindi automatic. No original English track listed. YouTube translation to English failed with IpBlocked; failure identity, metadata and hash retained, with no fabricated English transcript |
| Review scope | Full available Hindi caption text reviewed, using a local romanized reading aid for most of the track and original-script checks of critical units, liquidity, order, protection, loss-attribution and gap passages. No independent audio/chart/private-plan/journal/fill certification |
| Timing and chapters | Raw final cue ends at 9,030.88 seconds, approximately +1.88 seconds versus metadata; preserved. Source notes use actual caption windows, not unreliable later description-chapter offsets |
| Traceability | [Personalized-system notes](delayed-ep/15-tradetm-personalized-system.md): PS-O01–PS-O36 reference exact source-caption indices/time windows, all 60 delayed questions, decision IDs and PS01–PS18 planned cases |
| Primary checks | Official Kite order API, Zerodha MTF cost explanation, FOMC calendar and MSCI April clarification consulted. MSCI fixture distinguishes 29 May 2026 close implementation from 1 June effective date; this does not establish recording date or price causation |
| Arithmetic | 40% notional × 1.5% stop = 0.6% gross NAV risk; 40% × 4–6% = 1.6–2.4%. Hypothetical 0.6% risk / 5% distance = 12% notional before costs. ₹20 lakh → ₹60 lakh = +200%, not +500%. Proportional trim example preserves cash/remaining exposure and does not lock unrealized profit |
| Validator change | Each observation is checked against its declared archived caption file; primary language must match retrieval metadata. Hindi-only evidence and hashed failed-translation records are supported while all earlier English/bilingual checks remain covered |
| Additional-video registry | Five TradeTM sources contain 3,730 English and 4,820 Hindi segments, 110 observations and 60 planned cases; metadata/caption hashes, timing, source lineage and references checked |
| Boundaries | Daily V04 priority unchanged; exact entry/stop/expiry/management fields remain unresolved, account policy remains unset and execution disabled. No scheduled user calendar/briefing task, funded product or broker order activated |
| Current documentation checks | Passed: 705 local Markdown links, all original/delayed coverage, 21 current generated artifacts, source hashes and additional-source integrity |

The new scenarios are future implementation requirements. Source education and a personalized coaching plan do not establish a verified return projection, safe concentrated Indian exposure or comparative strategy profitability. No trading-system backtest or live execution test was performed in this pass.

## Exit rules and anchor timing — 9 November 2026

| Check | Result |
|---|---|
| TM06 source | `DvJdxlD6VOo`, TradeTM, published 25 September 2026; 1,363-second duration; 572 Hindi automatic-caption segments. English not retrieved after the collector's configured preferences; no translation claimed |
| TM07 source | `dasgSFjHIFI`, TradeTM, published 5 November 2026; 5,583-second duration; 1,150 English and 1,150 Hindi segments, both provider-labeled non-generated |
| Review scope | Full TM06 Hindi text reviewed using a Roman reading aid with original-script checks; full TM07 English text read with selected Hindi checks of next-day timing, resting orders, tight stops, monitoring, indicator clocks and holding. No independent audio/chart/ticker/filing/fill/return certification |
| Timing | TM06 raw final cue ends at 1,364.72 seconds; both TM07 tracks end at approximately 5,584.80 seconds. Raw timing and metadata differences retained |
| Source traceability | [Exit review](delayed-ep/16-tradetm-exit-rules-and-discretion.md): EX-O01–EX-O18, 46 affected questions, EX01–EX10 planned cases. [Anchor/timing review](delayed-ep/17-tradetm-anchors-and-entry-timing.md): AN-O01–AN-O28, all 60 questions, AN01–AN14 planned cases |
| Main conceptual update | TM07 explicitly includes delayed opportunities from the next day. This is recorded as source terminology, with next-session/event-availability and exact structure/clock qualification still required; no automatic Day-2 trade or compulsory multi-week wait |
| Primary documentation | Official Kite order/GTT documentation rechecked for trigger/order/fill distinctions and failed resulting orders. TradingView higher-timeframe documentation checked for developing/confirmed values, repainting and historical lookahead |
| Arithmetic | Two-thirds at +4R contributes 8/3R; adding a remaining third at +60R would total 68/3R before costs. Synthetic 100-share ₹100 entry/₹98 stop risks ₹200 gross; a changed ₹95 reference would imply ₹500, or at most 40 shares for the same hypothetical ₹200 budget before other constraints |
| Combined additional registry | Seven same-channel TradeTM sources: 4,880 English and 6,542 Hindi segments, 156 observations and 84 planned cases; metadata/track hashes, timing, lineage, question/decision/case references and primary languages verified |
| Current documentation checks | Passed: 736 local Markdown links, full original/delayed coverage, 21 current generated artifacts and all source/observation checks |
| Boundaries | V04 research priority retained, comparator unchanged, exact daily strategy fields unresolved, actual account values unset and execution disabled. No live override, delayed protection policy, re-entry, resting order or automatic trade activated |

The 24 new cases are future implementation obligations. No strategy backtest, discretionary-outperformance study, calibrated probability model, broker capability trial or live execution test was performed. Upstream workflow sources remain unchanged; documentation integrity does not establish a profitable strategy.

## Illustrated delayed-EP thread — 9 November 2026

| Check | Result |
|---|---|
| Requested artifact | Updated the user's [Markdown thread](../Ankur%20Patel-2119766962167595042-twitter-thread.com.md) with six numbered illustrated sections: identify, enter, initial stop/sizing, trail, optional top-up and exit, followed by a hypothetical INR walkthrough |
| Original preserved | [Original clipping](delayed-ep/sources/reference-threads/ankur-patel-2119766962167595042/original-thread.md), five original reference images and source hashes archived. Attribution distinguishes the new explanation from Ankur Patel's original content; public X-page access failed, while the supplied clipping and its five image URLs were available |
| Image workflow | Built-in imagegen edits; six selected 1536×1024 PNGs copied into the workspace. Exact [final prompts and image manifest](delayed-ep/assets/illustrated-thread/prompts.json), input references, hashes and production notes saved |
| Visual QA | All six selected images inspected. Early variants with pre-event entry/stop placement were rejected. Final entry/protection markers use the post-event base; later trailing/add/exit cards distinguish the higher second base. Labels and footer are readable and within the frame |
| Content boundaries | Illustrative daily structural-trail package; no automatic coil/EMA entry, seller-exhaustion certainty, fixed-percent stop or risk-free add. Stage diagrams are hypothetical, not a verified continuous price series or validated strategy |
| File/number checks | Six ordered sections and six local image embeds, cover path, all thread-local links, 21 current generated plan artifacts, original/reference hashes and selected PNG dimensions/hashes verified |
| Arithmetic | ₹121 − ₹114.50 = ₹6.50; floor(₹1,000 / ₹6.50) = 153 shares before costs/capacity; ₹141 − ₹131.50 = ₹9.50 per added share |
| Current planning checks | Passed: 740 local Markdown links in the implementation-plan tree, all existing coverage/source checks, and additional direct checks of the requested root-level Markdown thread |

The source-informed strategy/account state is unchanged. No strategy backtest or live orders were run; the original root-level clipping was rewritten only after its exact source backup had been preserved.

## Delayed-EP research database feasibility — 9 November 2026

| Check | Result |
|---|---|
| Requested workspace | All nine repositories from OpenAlgo and the supplied list cloned under `repositiories/`; full commits and retrieval metadata in the [clone manifest](../repositiories/manifest.json) |
| Review evidence | [Repository study](delayed-ep/research-database/01-repository-review.md) and [evidence register](delayed-ep/research-database/evidence-register.json): nine pinned HEADs, 39 selected-file hashes, license observations, reuse decisions and actual timing/holding/cost limitations. Selected-path source study, not full audits or reproduced strategy results |
| Source archive | Original user attachment retained unchanged; seven official OpenAlgo Markdown pages archived byte-for-byte with SHA-256/size/URL metadata. `.md.txt` preserves upstream root-relative links as archival text rather than workspace links |
| Design deliverable | [Research plan](delayed-ep/research-database/README.md) separates casebook, event study and causal strategy/portfolio replay; includes Indian source/coverage contracts, revisions and availability, full population/failure counts, experiment/holdout design, backlog and unresolved decisions |
| Executable prototype | [SQLite schema](delayed-ep/research-database/schema.sql) and five descriptive queries; no persistent market database, data importer, scanner, P&L/accounting engine or broker route delivered |
| Offline checks | [Design checker](delayed-ep/research-database/tools/check_research_design.py) passed 30 fictional constraint/report cases, source/commit/archive integrity checks, and an empty-schema check. Covers unavailable/mismatched inputs, revisions, frozen releases, entry timing, limits/partials, fixed risk, retained non-triggers/failed trials and observed/unknown/censored denominators |
| Scope of passing checks | Guards validate declared metadata and selected storage invariants. They do not authenticate market timestamps, prove feature causality, calculate trading P&L, enforce full portfolio accounting or provide secure holdout access control |
| Existing plan checks | All 21 generated artifacts current; full original/delayed traceability, source hashes, stage/account mappings and local Markdown links passed. Existing strategy/account fields remain incomplete, unset and execution-disabled |

No third-party application or skill was installed or executed. No broker connected, data purchased, authentic historical event/bar population ingested, empirical delayed-EP backtest performed or profitable/failed criterion inferred. The recommended next implementation work is representative historical data qualification followed by the first frozen event/data release.

## Populated delayed-EP case database — 9 November 2026

| Check | Result |
|---|---|
| User-confirmed scope | Two cases each: winners, losers, non-triggers, policy-blocked entries and missing-data cases; ten distinct selected earnings events |
| Persistent artifact | [SQLite database](delayed-ep/research-database/data/delayed_ep.sqlite), latest release `pilot-5347e7dc0a9eae1dca21`; two implementation versions retained in the database and an earlier development snapshot archived separately |
| Retained population | Latest release: 44 manually sourced earnings episodes across nine stocks; 22 initial/no-setup failures, 14 simulated losses, four non-triggers, two positive simulated results and two policy blocks. Two additional data-audit records remain separate, with unknown outcomes |
| Primary evidence | All 44 earnings dates checked against primary PDFs/HTML or captured renderings of official pages. Twenty direct company-page requests returned 403; the accessible public web-rendered excerpts are labeled separately. Date-only availability is reconstructed conservatively, never represented as an original real-time receipt |
| Prices and provenance | 436 successful NSE daily archive requests, 3,842 normalized EQ-series stock bars in the latest release; raw objects, content hashes, source attempts and manifest retained. Older provider/raw-price scale differences identified and contemporary NSE prices used for execution-price calculations |
| Restricted implementation | Completed-bar/open-only decisions, independent episode sizing, structural stops, next-session trailing changes, no adds/retries, bounded entries, hypothetical fills, proxy charges and per-episode cash/receivable ledgers. No actual broker execution or funded multi-stock portfolio |
| Missing-data evidence | Two bounded one-session one-minute requests returned HTTP 422 with explicit historical-coverage errors. One audit demonstrates an actual daily candle touching both hypothetical trigger and stop; the other lacks independent intraday stop-execution evidence. Neither audit receives invented P&L |
| Automated checks | Thirty fictional schema/report cases and eleven fictional engine fixtures passed; current real data passed primary/raw hashes, SQLite integrity/foreign keys, cohort/category reconciliation, fill/cost/P&L/cash reconciliation for sixteen hypothetical completed episodes, unknown/non-trade handling and source/account boundaries |
| Causality corrections | Completed-bar review moved to an end-of-day bucket to avoid treating special evening sessions as complete early. Truncated future data preserves an already knowable entry and censors exposure. Numeric thresholds and observed cohort classifications unchanged; earlier implementation evidence retained |
| Reproducibility | Offline identical-input rebuild retained the same release and database hash; ten case Markdown hashes and ten chart hashes checked. All reports/queries filter the latest release |
| Case documents and visual QA | [Ten illustrated cases](delayed-ep/research-database/05-pilot-casebook.md), selected/all-cohort CSVs and command/SQL guide delivered. All ten charts inspected together; plotted event/entry/exit/stop and data-gap markers use actual archived daily prices and hypothetical execution labels |
| Interpretation | Outcome-selected demonstration, not an unbiased validation cohort. TRENT's positive case is nearly breakeven and turns negative under doubled charge assumptions. No validated delayed-EP edge, best criterion, certified historical tariff or actual fill quality inferred |
| Existing plan | All 21 generated artifacts current; original/delayed/source traceability and local links passed. Source-informed profile remains incomplete, actual account policy unset and live execution disabled |

The current artifacts implement the user's request beyond the earlier feasibility pass. [Run/query instructions](delayed-ep/research-database/06-running-the-pilot.md) distinguish cached rebuilding, explicit network collection, hypothetical research results and remaining data/production requirements. PDF/plotting dependencies were used; cloned applications and third-party agent skills were not run or installed.

## Iterative research-agent brief — 9 November 2026

| Check | Result |
|---|---|
| Requested artifact | [Copy-ready research-agent prompt](delayed-ep/research-database/07-research-agent-prompt.md), grounded in the actual workspace, source-informed gaps, source lessons, repository audit and populated pilot |
| Mental-model fidelity | Requires source/rule reconciliation, a complete separately named mental-model baseline and explicit treatment of unresolved assumptions. The simple pilot and older DR rules remain named comparators |
| User's ten dimensions | Event identity, identification, confirmation/conformance, granularity, entry, initial stop/sizing, trail, pyramid, exit and market situation; plus full lifecycle, cash/risk competition and funded portfolio combination |
| Learning protocol | Baseline, diagnosis, preregistered hypothesis, minimal challenger, causal replay, matched/economic/uncertainty evaluation, promotion/rejection/inconclusive status and append-only research history |
| Objective and limits | Highest defensible evaluation net win rate subject to expectancy, payoff, tail/drawdown, costs, capacity and coverage. Initial campaign bounds: ten rounds, thirty distinct rule configurations, at most three active hypotheses per round and one final-holdout reveal |
| Evidence safeguards | Complete event denominators, separate setup-label accuracy and P&L, blinded labels, as-of features, explicit missing/censored states, chronological/issuer testing, exposure register and a genuinely isolated or transparently qualified final evaluation |
| Resumption and deliverables | Required rulebook, profiles, database records, code, trial/hypothesis ledgers, criteria-change/failure maps, per-round reports and checkpoint with counters, hashes and exact next action |
| Verification | Existing latest release and counts inspected read-only; all 21 generated plan artifacts current and original/delayed/source/local-link validation passed. The populated database hash remains equal to its saved build manifest |
| Turn scope | Authored and indexed the agent brief. No new optimization campaign or trading experiment was started by this prompt-authoring task |

## Full delayed-EP research-system plan — 9 November 2026

| Check | Result |
|---|---|
| Requested scope | [Full system plan](delayed-ep/research-system/README.md), replacing the single-agent-only scope while retaining research-first delivery. Architecture, source reconciliation, dimensions, controlled learning, repository/stack choices, delivery and operations documented |
| Source fidelity | Both supplied drafts preserved byte-for-byte with hashes; nine existing clone HEADs and 43 selected-file hashes verified. Four additional pure-decision/breadth/regime/momentum helper files reviewed beyond the prior 39-file study; no third-party application executed |
| Research coverage | 48 extensible dimensions and 48 proposed, untested hypotheses, each with mechanism, measurements, availability/data contract, falsifier, readiness and component owners. Integrity requirements cannot be optimized away |
| Architecture | 13 planned logical components; typed releases/profiles/trials/ledgers; PostgreSQL control, immutable evidence/Parquet, worker-local analytics, bounded proposal agents and independently protected evaluation. No claim that a shared filesystem or database flag secures a holdout |
| Learning controls | Ten-round/thirty-full-TrialSpec initial bounds, 21/6/3 exploitation/exploration/falsification allocation, complete failed-trial/exposure history, conditional no-trade policy, one final reveal and forward shadow. Baseline/folds/sensitivity accounting explicitly defined |
| Delivery | 24 planned work items with acyclic dependencies and concrete acceptance; all marked unbuilt/unpassed. Engineering estimate 61–100 engineer-days after data access, excluding procurement, unbounded cleanup and statistical/forward waiting time |
| Verification | New read-only plan checker passed dimension/component/backlog/policy coverage, original archives, all repository pins/hashes and pilot hash. Existing 21 generated artifacts current; original/delayed/source coverage and 928 local Markdown links passed before this verification entry |
| Existing evidence preserved | Populated SQLite SHA-256 still matches its saved build manifest. Existing source-informed profile remains incomplete, actual account settings unset and execution disabled |
| Scope limits | Planning artifacts and plan-integrity code only. No platform deployment, new market-data campaign, empirical optimization, trading backtest, third-party installation or broker action performed. No profitable rule or universal market robustness claimed |

The [repository decisions](delayed-ep/research-system/05-repository-and-stack-decisions.md) include primary documentation links for optional infrastructure. Passing these checks validates this plan's internal consistency and provenance, not the proposed platform or a trading edge.

## Two researcher versions and mandatory shared core — 10 November 2026

| Check | Result |
|---|---|
| User direction | [Two-version index](delayed-ep/research-system/README.md): simplicity-first POC and full version, both required to execute existing rules, investigate all outcomes/deeper patterns, register changes, replay/compare and keep a complete running log |
| Shared research core | [Loop and log contract](delayed-ep/research-system/08-research-loop-and-logs.md) now includes layer-specific evaluation, a per-rule effectiveness report, observation-sequence analysis, structured failure tags, competing hypotheses, counterfactual limits and journal/checkpoint fields |
| POC | Six planned steps; one researcher, serial runner, versioned JSON, local files/SQLite and reports; baseline profile/replay/release-pointer hashes pinned. Existing 44 daily cases and two audits remain exposed evidence. Initial bounds: three rounds, one active hypothesis, eight distinct full trials and zero final-holdout reveals |
| Full version | Same core demonstrated at P0 before central infrastructure or expanded collection. Full backlog retains 24 items; source/cohort qualification precedes central DB, and independent evaluation does not depend on a console, automatic allocator or unused regime package. Additional capabilities require a research/control need |
| Source/history preservation | Supplied review archived and hashed; previous full backlog/delivery documents preserved. Both original draft archives, nine clone commits and 43 selected-file hashes still match. No cloned application installed or executed |
| Existing pilot checks | Read-only inspection and existing checker passed: 11 fictional causality/risk fixtures; 46 retained case records, 44 primary event dates, 3,842 bars and 436 archives; 16 completed hypothetical episodes reconcile declared fills/costs/fixed risk/standalone cash. This checks existing evidence, not a new optimized strategy |
| Planning checks | Two version manifests, inherited eight-step mandatory core, six POC and 24 full acyclic work items, V0-before-infrastructure ordering and access/budget boundaries pass. Existing 21 generated artifacts current; all source/traceability checks and 1,002 local links passed before this verification entry |
| Boundaries | New researcher versions remain planned/unbuilt. No new hypothesis search, market-data campaign, independent holdout evaluation or trading action started. Pilot database hash unchanged, source-informed broader profile still incomplete, actual account policy unset and live execution disabled |

The [POC researcher brief](delayed-ep/research-system/poc/02-researcher-brief.md) is the short implementation/run handoff. The earlier long agent prompt remains a full-version reference; it cannot override the simpler POC policy or the shared researcher core.

## Opening-minute EP execution source — 15 November 2026

| Check | Result |
|---|---|
| Requested video | [Opening EP execution review](delayed-ep/19-tradetm-opening-ep-execution.md), video `1Li8jtUP6VI`, TradeTM, public metadata publication 13 November 2026, duration 54:50 |
| Retrieval | Public web reader was throttled; existing caption collector retrieved 654 English and 654 Hindi segments, both provider-labeled non-generated. Separate public-watch-page metadata extraction confirmed public playability, duration and channel. Original collector record and extraction receipt retained; no authenticated playback or restriction bypass |
| Review | Full available English text read; critical Hindi checks of anchors, headroom, trend/holding fit, personal 1.5% shortcut, trailing/adds, entry self-critique and cutoff. Audio/charts, replay session, exact instruments/events, prices/fills and historical bands not independently authenticated |
| Accuracy limits | Preserved final cue overhang of 1.599 seconds; documented English negation, risk-unit and issuer-name ambiguities. Publisher stock list remains case leads, not a market database. Video time is separate from market time; selected panel is not an unbiased universe |
| Traceability | TM08: 24 timed observations, 12 planned scenarios, six proposed untested questions mapped to existing research dimensions, and evidence links for 51 delayed questions. Source guard prevents silent daily-rule or account-policy inheritance |
| Research integration | Both versions retain the shared existing-rules → backtest → diagnose → hypothesis → change → replay/compare → complete-log core. Opening-minute hypotheses require suitable data/grammar; no new infrastructure, six-way search or automatic baseline change required |
| Primary reference check | Official NSE price-band and daily-review pages consulted for generic fixed/dynamic-range distinction and previous-close basis; actual replay-date restrictions remain unknown. Hypothetical ₹100 close / ₹110 bound / ₹106 entry gives 3.7736% entry-relative headroom, not a calibrated profit or execution forecast |
| Source registry | Eight additional TradeTM lessons now total 5,534 English and 7,196 Hindi segments, 180 observations and 96 planned scenarios; eleven videos including the three earlier Stockbee sources. Source lineage preserved; no independent performance inference |
| Checks | Original/delayed/source/track/observation/proposal/dimension/case/link validation and 21 generated artifacts passed; 1,016 local links before this verification entry. POC/full scope/dependency/baseline hashes passed. Existing pilot checker passed 11 fictional engine fixtures and real-release provenance/ledger reconciliation |
| Boundaries | Documentation/source ingestion only. New researcher automation remains unbuilt; no optimization campaign, new trading simulation experiment, qualified intraday dataset, broker connection or order. Existing executable baseline and pilot database hash unchanged; broader source-informed profile remains incomplete, actual account settings unset and execution disabled |

The twelve source scenarios are planned research/engine obligations. They have not been executed as strategy tests, and the six source proposals are not registered experiment results or demonstrated improvements in success rate.
