# Delivery sequence, feasibility and open decisions

[Research index](README.md). This is an implementable backlog with dependencies and evidence gates. Estimates are planning ranges for one experienced engineer; they exclude vendor procurement delays, exhaustive manual annotation and later broker/live work. They are not delivery commitments.

## Delivery sequence

| Work package | Depends on | Implementation | Acceptance evidence | Indicative effort |
|---|---|---|---|---|
| R01 Data qualification | Research scope | Sample events, daily/intraday prices, inactive securities/actions; source/rights/coverage matrix | Original documents and timestamps inspected; cross-source sample; written gap/rights report | 3–5 engineering days plus vendor wait |
| R02 Evidence/release store | R01 contracts | Content-addressed raw objects; retry-safe import jobs; identity/session/reference normalization; immutable release manifest | Replay of importer is idempotent; original/revised objects both recoverable; missingness report | 4–7 days |
| R03 Event population | R02 | Canonical event deduplication, original/revision facts, historical universe membership and conservative availability | Event count reconciliation; no survivor-only shortcut; unresolved events visible | 4–7 days |
| R04 Casebook and blind review | R03, bars | Event timeline, cutoff-limited chart, rubric, disagreement and later-outcome view | Known failures/non-triggers visible; later bars hidden during review; labels retain provenance | 4–6 days |
| R05 Event study/features | R03, frozen daily release | Versioned past-only response/base/context features and fixed-horizon outcomes; controls and missing/censoring logic | Removing future bars leaves past features unchanged; denominator-aware reports | 4–6 days |
| R06 Complete baseline policy | R04/R05 for interpretation; no outcome tuning disguised as specification | Freeze one V04 profile, research-capital assumptions, fill/cost/risk/exit protocol and split/search plan | No null executable fields; reviewed hash; draft rejected by replay | 2–4 days |
| R07 Reference replay | R02, R06 | Restricted event-driven long-equity engine; orders, stops, trails, cash/actions and ledger | Causality/gap/band/ambiguity/accounting cases in [protocol](03-backtest-and-experiments.md#conformance-before-parameter-search) pass | 7–12 days |
| R08 Conditional experiments | R05, R07 | Registered small hypothesis set, chronological folds, cluster-aware intervals, subgroup reports and cost stress | Trial ledger complete; controls and sparse/unknown strata shown; no final-holdout search | 4–7 days |
| R09 Portfolio and fast-engine qualification | R07/R08 | Shared cash/risk/ranking; overlapping events; optional VectorBT/Backtrader adapter | Funded chronological portfolio; per-fill reconciliation on supported cases; capacity sensitivity | 5–10 days |
| R10 Forward research shadow | Frozen selection and validation evidence | Same feature/policy contracts on fresh actual receipts, alerts and independent paper ledger | Predeclared observation period/precision, data freshness and model-versus-fill discrepancy report | Separate later phase |

Total R01–R09 is roughly 37–64 engineering days, with substantial uncertainty in historical event/reference cleanup and corporate-action accounting. A narrow event-study release can ship after R05; it must not be marketed as a completed executable strategy backtest. Procurement and data rights can dominate elapsed time. Re-estimate after R01 using actual coverage and processing rates.

The initial SQL/check script was an R02/R03 design spike. The subsequent [populated pilot](05-pilot-casebook.md) executes a subset of ingestion, source checks, episode replay and case reports; it does not complete the production acceptance gates above.

## Concrete interfaces

Keep one repository/module boundary per responsibility initially; a local job runner and transactions are enough. Proposed interfaces:

| Interface | Input | Output / invariant |
|---|---|---|
| `ingest_events(source, span)` | Documented archive request and capture metadata | Immutable artifacts + event revisions; unresolved timestamps preserved |
| `ingest_bars(source, instrument, interval, span)` | Effective-dated instrument mapping and coverage request | Raw payload + normalized partition + quality/gap records |
| `publish_release(release_spec)` | Exact artifact IDs, reference versions, coverage results | Frozen manifest; publish atomically, no in-place revision |
| `build_cohort(release, population_spec)` | Historical universe and authenticated event set | One declared member per event/instrument/family, including missing/no-setup states |
| `features_as_of(member, cutoff)` | Release, profile-compatible feature code and cutoff | Snapshot with source references and maximum input availability |
| `review_case(member, cutoff, rubric)` | Blinded historical window | Versioned human annotation; no automatic historical trading authorization |
| `replay(profile, release, fold, research_policy)` | Complete frozen versions and allowed interval | Decisions, attempts, orders, fills, positions/cash and outcomes |
| `report(run, analysis_plan)` | Frozen ledgers and cohort counts | Funnel, net outcomes, controls, uncertainty, missingness and failure attribution |

Each persisted record needs a stable key and version. Commands emit job status, coverage counts and quality reasons. A report must link back to the exact event document and every decision's input snapshot. A source update cannot silently change a saved case chart or published metric.

## Research decisions to close

These extend the existing [DP decision register](../06-evidence-and-decisions.md#open-decisions); they do not mark DP decisions closed or replace the shared account policy.

| ID | Decision | Proposed next action | Required evidence / owner role |
|---|---|---|---|
| R-D01 | Pilot population, dates and catalyst class | Earnings-first long cash V04; choose historical universe and contiguous span after coverage audit | Data/research lead: original event/universe sample, cap/liquidity bias statement; relates DP01/DP02/DP04 |
| R-D02 | Archive/vendor and rights | Compare exchange/licensed archive plus broker/OpenAlgo sample | Data owner: historical/inactive/revision coverage, retention/export rights, quote; DP10/DP11 |
| R-D03 | Historical availability convention | Separate actual forward receipts from reconstructed conservative timestamps | Research lead: timing precision/lag sensitivity, date-only exclusion protocol; DP04/DP11 |
| R-D04 | Exact V04 structure and entry clock | One daily close-next-open baseline, intraday profile separate | Strategy owner: complete grammar, invalidation, fill bound and expiry; DP03/DP05/DP06 |
| R-D05 | Management package and retry/add scope | Begin with one attempt/no adds, then registered extensions | Strategy/risk lead: complete precedence/activation/stop/trail/exit specification; DP07/DP08 |
| R-D06 | Research risk/capital/cost/capacity assumptions | Version explicit hypothetical research settings, not actual user account values | Research/risk lead: dated charges, cash rules, tail/capacity tests; DP09/DP10 |
| R-D07 | Simulator dependency and licensing | Restricted own reference model; time-box Backtrader spike; optional VectorBT | Engineer: conformance traces, compatibility, license review for intended use; DP10/DP12 |
| R-D08 | Primary endpoint, uncertainty and pass limits | Net event expectancy plus drawdown/capacity/coverage constraints | Research lead: precision/effect-size plan and preregistered pass/fail/inconclusive criteria; DP12 |
| R-D09 | Split dates, embargo and trial budget | Chronological rolling validation plus blind final holdout | Research lead: coverage/follow-up map, overlapping-label treatment and trial registry; DP12 |
| R-D10 | Subjective case labels | Blind charts, explicit rubric, reviewed disagreements | Review lead: consistency audit and descriptive/replay label separation; DP03/DP05 |
| R-D11 | Missingness and ambiguous fills | Explicit unknown/censored/bounds; no silent deletion | Research/data lead: stratum coverage and sensitivity to pessimistic/optimistic cases; DP11/DP12 |
| R-D12 | Promotion to forward shadow | Require qualified data and frozen historical protocol/results | Engineering/research lead: independent forward observation plan; no live order route implied; DP12 |

There is useful work before all strategy decisions close: source qualification, event population, revision storage, blind case review and event studies. A complete executable replay depends on R-D04–R-D09; an optimizer cannot legitimately fill those gaps by selecting the prettiest historical equity curve.

## Research UI and reports

The case viewer should have a population/funnel page, a filterable event list and a case timeline. Filters include event/response/base/regime/liquidity/entry-family and quality states. Show a blind cutoff chart for annotation; the outcome view reveals later prices only after the review is committed. Display source time, reconstructed-vs-forward status, frozen profile and data version next to each case.

For an outcome comparison, show a table such as `reaction bucket × market regime → events / setups / triggers / fills / observed / missing / net expectancy / uncertainty / tail loss`. Do not sort by the largest return alone. Clicking a failure should expose whether it was a thesis failure, false break, overly wide stop, fill/cost issue, portfolio block, gap/circuit loss, competing catalyst or unknown data. Keep raw tags as descriptive diagnosis, with any predictive feature tested separately.

The [example queries](queries.sql) demonstrate funnel reconciliation and observed-outcome denominators. They do not calculate cluster intervals, validate an edge or replace event/portfolio accounting.

## Risk and feasibility register

| Risk | Consequence | Implementation response |
|---|---|---|
| Original filing time/revision unavailable | False causal signal or financial hindsight | Preserve uncertainty; later conservative cutoff or exclusion; compare lag sensitivity |
| Inactive equities/history absent | Survivor bias and missing worst failures | Historical universe audit; licensed retrieval; bound claims to a declared covered cohort |
| Only daily bars | Intrabar fills and sequence unknown | Daily next-open baseline; finer data for all qualified ambiguous cases; report bounds |
| Cash shares locked at a lower band / delisted | Stops or terminal exits impossible | Carry/mark exposure; no-fill state; adverse tails and unresolved entitlements reported |
| Corporate-action handling incomplete | False signals and false P&L | Separate raw/adjusted series; explicit share/cash/entitlement ledger; quarantine unsupported events |
| Many rule combinations and repeated validation | Curve-fitted criteria | Bounded preregistered trials, full ledger and untouched final test |
| Manual labels see future winners | Hindsight disguised as pattern detection | Blind cutoff/rubric; source-selected examples isolated |
| Tiny/sparse subgroup or common market episode | Inflated confidence | Counts, clustered uncertainty, stability and inconclusive result |
| Mutable broker cache / data re-download | Irreproducible performance | Immutable raw artifacts and exact release hashes |
| Fixed repo costs/ticks/session assumptions | Invalid historical net returns | Effective-dated reference inputs and cost/fill stresses |
| AI-generated strategy edits evaluation | Invalid comparison or data leakage | Frozen harness and restricted inputs; no final-holdout or live-order capability |

## Current deliverable boundaries

The nine repositories and selected official docs are locally available for further engineering study. This plan answers how to build a defensible database and evaluate criteria; it does not answer which criteria have actually worked in India. That requires authentic data and the experiments above.

The initial feasibility pass did not install/run the cloned applications or connect to a broker. The subsequent [pilot execution](06-running-the-pilot.md) downloaded public evidence, ran our restricted simulator, and used PDF/plotting dependencies to verify sources and produce charts. No third-party agent skills, broker connection, live orders or paid data purchase were activated. The real source-informed strategy and account settings remain planning-only. The next work beyond the pilot is broader point-in-time population, rights, session/action/cost and execution-data qualification, followed by independent validation.
