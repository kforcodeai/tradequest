# Full-version delivery and acceptance

Updated 10 November 2026. [Start with the six-step POC](poc/README.md). This document is the growth backlog for the [full version](full/README.md). Both versions follow the [same researcher loop and running log](08-research-loop-and-logs.md): reproduce existing rules, investigate, register a change, replay and retain the finding.

## Sequence

| Phase | Deliverable | Full work items |
|---|---|---|
| P0 | Existing V0 reproduction and the shared serial researcher loop | RS01, RS16, RS17 |
| P1 | Local source feasibility, historical references/events, cohort audit and early evidence boundaries | RS03, RS04, RS05, RS06, RS13 |
| P2 | Qualified features/registry; central control only when justified | RS02, RS07, RS08 |
| P3 | Unoptimized baseline, reference execution and funded ledger | RS09, RS10, RS11 |
| P4 | Measurement and reliable experiment accounting | RS12, RS14 |
| P5 | Qualify agent/code-proposal boundaries for expanded research | RS15 |
| P6 | Independent frozen-candidate evaluation and prospective shadow | RS21, RS22 |
| P7 | Measured scale and operational extensions | RS18, RS19, RS20, RS23, RS24 |

First reproduce V0 and demonstrate a bounded serial learning round using the POC core and its explicit evidence limits. This proof precedes central infrastructure and expanded source collection. Local evidence feasibility and cohort coverage no longer depend on PostgreSQL. Protected partitions are reserved before exploratory access. A release evaluation does not require a console, automatic allocator or unused regime package. Prospective original receipts can be captured during source work; forward policy evaluation begins only after the policy is frozen.

The earlier **61–100 engineer-day** estimate describes the broad full scope after required data access, not the POC. It is engineering judgment, excludes acquisition/large cleanup/forward observation time, and should be re-estimated after source qualification and reference-engine checks. The prior [delivery plan](sources/full-delivery-v1.md.txt) and [backlog](sources/full-backlog-v1.json) are preserved for traceability. Do not make infrastructure effort a prerequisite for the first useful research report.

## Data and population gate

First declare instruments with historical eligibility, event categories, date span and source inventory without selecting for outcome. Begin with a tractable event family such as earnings. Audit expected events, acquired/authenticated documents, duplicate/revised disclosures, missing collection, unknown availability and candidate attrition. Explain how the expected inventory was built; successful downloads alone do not establish completeness.

A source coverage matrix records period/resolution, inactive instruments, original clocks/revisions, prices/actions/reference schedules, rights, retrieval limits, missingness and cost. Unknown historical fields remain unknown or conservatively bounded. More precise features or execution claims require correspondingly qualified data. Daily bars cannot certify minute-level paths, spread or queue fills. Current instrument lists and latest financial facts cannot silently replace historical versions.

Original dates with no exact publication time retain their precision and conservative availability bounds. Reconstructed public availability and actual prospective receipts are different evidence modes. If the data cannot support the proposed scope, reduce the claim, collect additional evidence or stop the dependent experiment.

## Qualification gates

| Gate | Required evidence | Blocks progress when |
|---|---|---|
| Q0 Definition | Frozen existing rules, source crosswalk and explicit assumptions | Required executable fields remain unresolved |
| Q1 Data | Outcome-independent population, original/revised sources, clocks and coverage | Critical unknowns or selection effects are hidden |
| Q2 Correctness | Leakage/clock tests, reproducible decisions, realistic gap/uncertain fill and accounting fixtures | Impossible fills, future inputs or unreconciled cash/quantities |
| Q3 Research | Registered contrast, unchanged comparison inputs, all trials/exposures and running log | Unlogged search, hidden failed trials or contaminated evaluation |
| Q4 Candidate | Preregistered net success/expectancy/loss/coverage criteria and adequate support | Cost/capacity fragility, unacceptable tails or inconclusive evidence |
| Q5 Independent evidence | Frozen candidate, controlled one-use final evaluation, honest verdict | Repeated oracle access or an unsupported final claim |
| Q6 Forward | New receipts, frozen-policy parity, health/latency and observed support | Stale data or unexplained divergence |

Passing an engineering gate does not imply profitable rules. Keep event-study, episode-simulation and funded-portfolio claims distinct. Live orders remain outside this research release; actual account settings stay unset.

## Full backlog

[backlog.json](backlog.json) is authoritative. All items remain planned/unpassed. Optional scale items are not prerequisites for POC success or the first independent candidate evaluation.

| Item | Work | Depends on | Acceptance evidence |
|---|---|---|---|
| RS01 · P0 | Freeze ontology and reconcile mental model (RC03) | — | Freeze the existing executable pilot baseline and source-to-rule crosswalk first; preserve FT/PB/FR/DR scope and record broader mental-model gaps without blocking exact V0 reproduction. |
| RS02 · P2 | Create control database and migration discipline (RC10) | RS01, RS06, RS17 | After population qualification, measured control/concurrency needs justify PostgreSQL or continued serialized local control; version keys, migrations, role boundaries and backup/restore are verified without broker credentials. |
| RS03 · P1 | Implement immutable evidence ingestion (RC01) | RS01, RS16, RS17 | Representative source/price availability is probed into local immutable files before central database setup; revisions and missingness are retained, and a scoped data-feasibility report gates expansion. |
| RS04 · P1 | Qualify historical reference inputs (RC02) | RS03 | Identity/symbol changes, sessions, actions, bands, costs and settlement have effective dates, coverage reports and explicit unknowns. |
| RS05 · P1 | Extract and authenticate events (RC01, RC04) | RS03, RS04 | Two-source conflict, revision, date-only and after-hours fixtures retain evidence and availability precision; reviewed extraction sample passes frozen criteria. |
| RS06 · P1 | Build full cohorts and controls (RC04) | RS05 | Before central infrastructure, a declared historical opportunity universe reconciles event-first and reaction-first discovery, missing collection, no-setup and blocked cases with measurable population coverage. |
| RS07 · P2 | Implement dimension and feature contracts (RC03) | RS01, RS02 | All 48 dimensions have owners, measurable tests and readiness states; invalid units, missing clocks and future dependencies are rejected. |
| RS08 · P2 | Compute causal features and contexts (RC05) | RS04, RS06, RS07 | Prefix invariance, publication-lag perturbation, revised-filing and historical membership tests pass for qualified features. |
| RS09 · P3 | Compile baseline and safe rule language (RC06) | RS07, RS08 | Frozen baseline produces typed intents and reason traces; incomplete grammar fails; no arbitrary eval or network from rule predicates. |
| RS10 · P3 | Implement reference fill and protection semantics (RC07) | RS04, RS09 | Next-opportunity fills, gaps, partials, bands, unknown paths and stop timing meet adversarial reference fixtures without fictitious fills. |
| RS11 · P3 | Implement funded cash and position ledger (RC07) | RS10 | Concurrent candidates, adds, fees, settlements, corporate actions and unresolved liquidation reconcile cash, quantities and equity. |
| RS12 · P4 | Build metrics and controlled comparisons (RC08) | RS06, RS11 | Every metric has a denominator and source ledger; clustered uncertainty, ablations, controls and funnel reports reproduce independently. |
| RS13 · P1 | Enforce splits and exposure boundaries (RC10, RC11) | RS01, RS06 | Before research inspection, historical partitions and event overlaps are frozen; final data is excluded from proposer mounts/access or explicitly unavailable for a protected claim; every exposure has an audit receipt. |
| RS14 · P4 | Implement durable trials, budgets and recovery (RC10) | RS02, RS12, RS13 | Atomic reservation, duplicate workers, expired leases, crash-after-artifact and retry exhaustion leave one verified effect and a complete budget history. |
| RS15 · P5 | Constrain proposal and coding agents (RC09) | RS07, RS14 | Only typed proposals and permitted tools; fabricated metrics, holdout requests, unsafe code and budget overrides are rejected in sandbox tests. |
| RS16 · P0 | Reproduce V0 and retain exposed pilot evidence (RC01, RC04) | RS01 | Read legacy inputs without modifying them, replay the existing V0 and reconcile all 44 daily cases plus two separate audits; retain hashes, selection/exposure limits and zero final-holdout eligibility. |
| RS17 · P0 | Demonstrate the shared serial researcher loop (RC08, RC09, RC10) | RS01, RS16 | The mandatory researcher core reproduces existing rules, reports each rule and all outcomes, diagnoses deeper patterns, registers a rule change, replays it, compares net success/guardrails and logs every result and next action; profit is not a pass requirement. |
| RS18 · P7 | Build atlas and research console (RC12) | RS12, RS14, RS17 | Blinded review hides future bars; case drilldown reproduces each intent and denominator; views log partition exposure and never bypass final access. |
| RS19 · P7 | Implement conditional market meta-policy (RC05, RC06) | RS08, RS12, RS17 | Lagged states and child rules are frozen together; funded evaluation includes no-trade, missed opportunities and selector complexity. |
| RS20 · P7 | Allocate exploration and bounded search (RC09, RC10) | RS14, RS17 | 21/6/3 slot defaults and stopping rules enforced; all suggestions, failures and external runs recorded; optional optimizer sees training folds only. |
| RS21 · P6 | Implement independent release decision (RC11) | RS13, RS17, RS12, RS14, RS15 | A frozen candidate can be independently evaluated without a console, automated allocator or unused regime package; one final reveal and an inconclusive/failure record bind exact code/data/rules and cannot enable orders. |
| RS22 · P6 | Capture forward shadow and drift evidence (RC13) | RS21 | Original receipt collection starts during data work; after candidate freeze, forward shadow checks signed-version parity, stale-data blocking and unchanged rules, without relabeling earlier observed data as unseen. |
| RS23 · P7 | Exercise recovery and access controls (RC01, RC10, RC11, RC13) | RS14, RS22 | Restore run reconstructs manifests/ledger; unauthorized final access fails; restart preserves budgets; health escalation and rollback are rehearsed. |
| RS24 · P7 | Complete acceptance and operator handoff (RC03, RC12, RC13) | RS18, RS21, RS22, RS23 | All 48 dimensions have evidence or explicit defer/unsupported reasons; reproducible end-to-end release and research handbook pass; live remains disabled. |

## First useful acceptance

The POC already defines the first learning milestone: exact existing-rule reproduction, one complete population/failure report and one registered challenger with an honest verdict and resumable log. For the full version add shared-cash/settlement/action correctness, support for the declared data/execution scope and genuinely protected evaluation. Fictional integrity fixtures stay separate from authentic historical cases.

Test intentionally leaked features, future-prefix invariance, after-hours/date-only events, revised filings, historical membership, gap-through stops, unknown circuit fills, partials, shared capital, entitlements/fees, missing/censored follow-up, failed/inconclusive promotion, restart and access boundaries. Hand-calculated or independent reference cases establish engine semantics; tests that mirror the same implementation do not.

A changed engine or corrected dataset requires both the baseline and challenger to rerun. Retain old evidence and mark the correction; never present a simulator change as discovered trading edge. Future performance may require uncertainty tolerances, while cash/quantity precision and rounding must reconcile explicitly.

## Decisions and constraints

RSD01: qualify data suppliers/history/rights and population. RSD02: complete ambiguous mental-model grammar in a separately named profile. RSD03: freeze hypothetical capital/risk/capacity assumptions without setting actual account policy. RSD04: preregister useful effects, loss/coverage guardrails and uncertainty/support requirements. RSD05: establish final-data custody/access before research inspection. RSD06: qualify any accelerator and dependency licensing. RSD07: measure blind-label disagreement. RSD08: measure data/compute/storage/agent cost and set explicit quotas.

Resolve routine choices with documented assumptions. Missing external data or authority blocks only dependent work. Main risks remain historical evidence quality, unobserved execution, adaptive overfit, scope growth and nonstationarity. Keep the simple loop usable while addressing them. A reliable finding that the current model lacks demonstrated edge is a successful research result.
