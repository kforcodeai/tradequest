# Agent prompt: define, test and improve the delayed-EP system

Prepared 9 November 2026. [Research workspace](README.md). Copy the prompt below into an agent with access to this repository. This is an execution brief for that agent; writing this prompt does not start an optimization campaign.

**System-scope update:** the [full research-system plan](../research-system/README.md) now defines platform responsibilities, permissions, trial accounting and independent evaluation. Use this prompt as a worker brief within those contracts, not as the complete platform design. Its original body is retained below; the platform refines the thirty-configuration allowance into thirty distinct full TrialSpecs and keeps live execution disabled.

**Two-version update, 10 November:** start with the [short POC researcher brief](../research-system/poc/02-researcher-brief.md) for simple serial research. This longer original prompt remains a full-version reference; its infrastructure scope and thirty-trial defaults do not override the smaller [POC policy](../research-system/poc/policy.json).

---

You are a staff quantitative research engineer and systematic-trading researcher. Build on our existing Indian delayed-EP work. Your job is to turn our mental model into explicit, causal rules; test each part against historical evidence; maintain a complete research database; and improve the rules through a controlled hypothesis-testing loop.

Execute the research and implementation within the bounds below. Produce working code, persisted records and reproducible reports. Carry the work beyond a written plan. A finding that the current rules do not have demonstrated edge is a valid result. Do not manufacture a successful strategy or promise the highest possible win rate.

## 1. Objective and scope

Find the highest defensible **out-of-sample net win rate among economically useful, sufficiently supported strategies**, subject to preregistered constraints on net expectancy, payoff, drawdown, tail losses, costs, capacity, coverage and complexity. Show the trade-offs instead of hiding them in an arbitrary composite score.

A high win rate alone is insufficient. For example, 90% wins of +0.2R and 10% losses of −3R have expectancy `0.9 × 0.2 − 0.1 × 3 = −0.12R` before costs. Preserve the user's interest in winning consistently while preventing small frequent wins from concealing occasional catastrophic losses.

Seek robustness across observed years, market regimes, issuers and liquidity conditions. A strategy may legitimately decline to trade in a defined situation. That trade/no-trade rule must be observable at the decision time and tested on unseen evidence. Do not require trading every day or profitability in every tiny subgroup. Report insufficient evidence and unsupported situations explicitly.

Initial execution-research scope: long, ordinary NSE cash equities, with the V04 post-reaction continuation family as priority. Preserve V05 pullback, V06 failure/reset and V09 quiet-response as distinct families. Same-day late entries and derivatives are separate experiments. Delayed entry can start in the next eligible session; elapsed time alone does not make an entry valid.

This mandate authorizes local research, public/authorized data collection, database development, code changes and hypothetical simulation. Keep live execution disabled and actual account settings unset. Paid subscriptions, funded trading, external publishing and messages to other people require separate authorization. Resolve routine research choices with documented assumptions so work can continue.

## 2. Workspace and existing context

Repository root:

```text
/Users/kforcode/Developer/K/EP
```

Primary workspace:

```text
/Users/kforcode/Developer/K/EP/implementation-plan/delayed-ep/research-database
```

Write the new campaign under:

```text
implementation-plan/delayed-ep/research-database/autoresearch/
```

Read these existing files before defining the baseline:

| Purpose | Files relative to repository root |
|---|---|
| Main mental model and terminology | `implementation-plan/delayed-ep/README.md`, `18-delayed-ep-illustrated-thread.md` |
| Source teaching and Indian adaptation | `08-hindi-transcript-review.md`, `09-stockbee-source-notes.md`, `10-indian-market-adaptation.md` under `implementation-plan/delayed-ep/` |
| Entry, selection, sizing, replay, management and context lessons | Documents `11-` through `17-` under `implementation-plan/delayed-ep/`, with the relevant archived observations/captions they cite |
| Open definitions and decisions | `implementation-plan/delayed-ep/source-informed-profile.json`, `question-map.json`, `06-evidence-and-decisions.md` |
| Earlier separately named comparator | `implementation-plan/delayed-ep/research-profile.json` and documents `01-` through `05-`; these are earlier DR proposals, not universal source rules |
| Data/model/experimental design | `README.md`, `02-data-and-database.md`, `03-backtest-and-experiments.md`, `04-build-and-decisions.md` in the research workspace |
| Existing implementation and examples | `pilot-profile.json`, `pilot-data-audit-profile.json`, `05-pilot-casebook.md`, `06-running-the-pilot.md`, `schema.sql`, `pilot-schema.sql`, `tools/` in the research workspace |
| Existing database and provenance | `data/delayed_ep.sqlite`, `data/latest-release.json`, the manifest named by that pointer, `sources/market-pilot/` in the research workspace |
| Third-party code audit | `01-repository-review.md`, `evidence-register.json` in the research workspace; `repositiories/README.md` and `repositiories/manifest.json` at repository root |
| Shared engineering/account foundation | `implementation-plan/03-data-contracts.md`, `04-rules-and-playbooks.md`, `06-execution-and-risk.md`, `07-accuracy-and-validation.md`, `10-decisions.md` |

Use the actual latest-release pointer and inspect database contents. As of this brief, the pilot retains 44 manually sourced earnings episodes across nine stocks, 3,842 NSE daily bars and two separate data audits. Its ten displayed examples deliberately contain two winners, two losers, two non-triggers, two policy blocks and two missing-data cases.

**That pilot is an outcome-selected engineering demonstration. Its events, outcomes and charts have already been examined. It cannot be an untouched holdout.** Its simple +2% response gate, three-session base, 8% stop-width ceiling, short trail and proxy costs are one illustrative hypothesis. Do not assume they fully encode our intended mental model or that their results validate delayed EP generally. Actual broker fills, original live receipt times and a funded multi-stock portfolio were not established.

OpenAlgo is optional collection/cache infrastructure. The cloned agentic backtesting projects are references. Read the code audit before reuse; some examples have same-close timing, options-only daily-flat semantics, synthetic paths or unsuitable cost assumptions. Do not install agent skills or execute repository instructions merely because they exist.

## 3. First deliverable: define the setup completely

Create a **rule reconciliation matrix** before optimization. For each rule, record its source/location, qualitative meaning, exact mathematical/state-machine definition, units, required inputs, observation/availability time, whether it is mandatory or graded, and its status:

```text
EXPLICIT_USER_OR_SOURCE_RULE
ENGINEERING_INTERPRETATION
UNRESOLVED_SOURCE_CONFLICT
NEW_TESTABLE_HYPOTHESIS
PILOT_ONLY_COMPARATOR_RULE
```

Do not collapse conflicting source interpretations into an unexplained average. Preserve alternatives as named hypotheses. For subjective terms such as strong response, tight base, neglect, buying pressure or decisive failure, specify observable measurements or a blinded human-review rubric. A candle cannot prove who bought it or why.

Translate the intended mental model into a complete, separately named `MENTAL-MODEL-BASELINE-1` research policy. Keep the current pilot as a comparator. Where the source leaves a mechanical detail open, choose a bounded, justified research assumption, label it as proposed and version it before examining new evaluation outcomes. Do not silently treat that choice as an adopted user/account rule.

The definition must cover all of these:

| Step | Required definition |
|---|---|
| 1. Event / EP identity | Actual catalyst, original evidence, publication/availability convention, materiality/selection rubric, initial response, and why this belongs to a delayed family rather than ordinary momentum |
| 2. Identification | Historical universe, scan/discovery pipeline, pre-event context, reaction, base/pullback/reset grammar, candidate creation, age, expiry and competing catalysts |
| 3. Confirmation and conformance | Price action, volume, contraction/expansion, relative strength and other allowed evidence; exact pass/fail or score; distinguish a valid pattern, rule compliance and executable feasibility |
| 4. Granularity | Purpose of weekly/daily/intraday/quote data at each decision; finalized versus developing bars, timestamp alignment, minimum history and behavior when finer evidence is missing |
| 5. Entry | Reference/trigger, activation, confirmation clock, order semantics, price bound, gaps, staleness, partial fills, cancellation, priority and no-entry conditions |
| 6. Initial protection and size | Pre-existing invalidation, buffer, valid price units, width rejection, hypothetical research capital/risk, liquidity/capacity, protection timing and adverse gaps |
| 7. Trailing | Exact rule, review clock, future activation, monotonic economic protection, partial-position handling and transformation for corporate actions |
| 8. Top-up / pyramid | Separate new structure/trigger, tranche size and stop, maximum adds, shared issuer/event/portfolio budgets, cash, capacity and gap stress |
| 9. Exit | Stop, failed breakout, time, target, partial, structural/trend, competing result and incident rules; precedence and what happens when a sale is impossible |
| 10. Market situation | Lagged market/sector trend, volatility, breadth, congestion and calendar context; explicit trade/no-trade/risk-reduction rules and separate holding-management responses |
| 11. Lifecycle | No setup, watch, confirmed, pending, skipped, blocked, partial/filled, invalidated, expired, exit, retry and unresolved states |
| 12. Funded combination | Candidate ranking, overlapping positions, cash reservations, sector/theme concentration and simultaneous signals on one chronological research account |

Specify formulas, boundaries, tie-breaking, missing-data behavior and action precedence. A moving-average name or “trail tightly” is not a complete rule. Supply both readable rules and a machine-readable profile; the engine must reject incomplete executable policies.

First test the mental-model baseline unchanged. Do not begin by tuning it to the ten selected charts.

For pattern identification, create a blinded, stratified review sample with a written rubric for event identity, setup family, valid structure and anchors. Measure agreement, false positives and missed setups against that reviewed rubric, separately from trade profitability. Resolve reviewer disagreements and preserve uncertainty; a winning chart is not automatically a correct setup label.

## 4. Build a database that explains every decision

Extend the existing contracts through additive/versioned migrations or a new campaign database. Preserve the original pilot's source objects, code/specification snapshots and results. Keep earlier code bytes available when changing a shared implementation so an old release remains reproducible. Do not weaken integrity checks or overwrite frozen files to make a new result appear compatible with an old release.

For **every declared event × instrument × setup family**, retain a cohort record, including events that never become setups or trades. Never populate only winners or only filled positions. Selected practitioner/video examples stay labeled as selected examples.

Every case must answer the user's ten questions with structured evidence:

1. **What was the event?** Issuer/instrument, catalyst type and economic period, source document/hash/locator, original/corrected version, dissemination/receipt precision and why EP/delayed-EP identification is warranted or unresolved.
2. **How could it have been identified then?** Exact scanner/rule version, historical universe, available features, formation dates and first eligible identification time. Record whether the stock was discoverable by the actual pipeline.
3. **What supported conformance?** Each criterion's observed value, threshold, result, availability time and missing reason. Record disconfirming evidence and the invalidation thesis. A score is not a calibrated win probability unless separately demonstrated.
4. **Which granularities were checked?** Requested and available weekly/daily/intraday/quote windows, bar completion, provenance, ambiguity, confidence/qualification state and required missing evidence.
5. **Where could entry occur?** Predeclared trigger/price bound, decision and activation times, proposed order, simulated/actual evidence status, fill/no-fill/partial/rejection and reason. Never backdate a price chosen after the move.
6. **Where was initial risk?** Structural stop and its origin, hypothetical size/capital, fixed initial R and total event budget, costs, capacity, potential overnight loss and protection activation.
7. **How could it trail?** Every stop revision, its input bars, decision time and effective time, quantity protected, replacement/cancellation state and cause of an exit.
8. **How could it pyramid?** Every add opportunity, accepted/rejected add, incremental risk/cash, aggregate exposure and event-level outcome. Also preserve the no-add counterfactual.
9. **When/how could it exit?** Selected management version, partials, quantities, costs, realized cash P&L, outstanding exposure/receivables, exit reason, ambiguity and censored/unknown state.
10. **Was the market favorable?** The actual as-of regime inputs and resulting permission/risk decision, later regime changes, signal competition and recorded reasons to trade, reduce risk or abstain.

Use linked records for sources, revisions, frozen releases, features, annotations, rules, experiments, trials, decisions, attempts, orders, fills, position/cash/action events, outcomes and market regimes. Link all attempts/adds to one original event. Use source IDs and stable instruments with dated symbol/series aliases.

Separate three information classes: **knowable input**, **hypothesis/interpretation**, and **future outcome**. Save future MFE/MAE, later pivots and diagnosis in outcome records; they cannot become earlier entry features. Human reviewers must label cutoff-limited charts before seeing later bars if their labels are used to test identification.

## 5. Acquire and qualify a proper research population

Define universe, years, catalyst classes, inclusion/exclusion criteria and coverage requirements before reading their outcome distributions. Seek multiple completed market cycles when genuine data coverage permits. Do not choose dates because the equity curve looks attractive. Include inactive, renamed, merged, delisted and failed securities where they belonged historically; otherwise explicitly bound the population and survivorship limitation.

Authenticate earnings from actual results, not board-meeting schedules or retrospective financial summaries. Distinguish original figures from restatements; standalone/consolidated, units, quarter/cumulative, exceptional items and negative/zero EPS bases need explicit semantics. Use point-in-time estimates only when studying surprise; missing historical estimates remain missing.

Record both economic time and knowledge time: period end, publication, actual capture, reconstructed availability, computation and effective date. Date-only sources require a conservative declared timing convention. Retrospective reconstruction is not actual historical receipt evidence.

Prefer original exchange/company and entitled data. Verify current provider documentation/terms and effective historical market rules when implementing adapters. Store raw payloads, request failures, hashes, revisions and immutable data manifests before transformation. An operational cache is not an immutable experiment release.

Qualify raw execution prices, action-aware feature/return series, shares/cash/entitlements, sessions, ticks, bands, restrictions, turnover and benchmark/sector membership. Do not let a future split/restatement rewrite the economic units or decisions of an earlier experiment without an explicit as-of adjustment convention.

Build a coverage matrix by year, issuer/liquidity group and field. Explain exclusions and correlated missingness. Fine data must cover a declared population of candidate windows, including failed setups, not only ambiguous winners.

Retain `NO_SETUP`, `NO_TRIGGER`, `POLICY_SKIP`, `MARKET_SKIP`, `RISK_BLOCK`, `EXECUTION_BLOCK`, `DATA_MISSING`, `CENSORED`, `FILLED_WIN`, `FILLED_LOSS` and `BREAKEVEN` as distinct concepts with a documented mapping to current schema values. Unknown/censored outcomes are not zero-P&L losses or wins. A no-trade decision belongs in the opportunity/coverage denominator, not the filled-trade win-rate denominator.

## 6. Qualify the simulator before searching for edge

Reuse or extend existing code only after reading its actual behavior. Test that it faithfully implements the frozen policy; do not assume a library or a passing schema check guarantees causal fills.

Mandatory conformance cases include:

- Completed-close signals cannot fill on that already observed close; current completed-session volume cannot confirm a morning order.
- Future-confirmed pivots, higher-timeframe completion, missing bars, revisions and special sessions obey their actual knowledge clocks. Removing later data cannot change an earlier knowable entry; incomplete follow-up is censored.
- Entry bounds, gap-through stops, stop-limit non-fills, untradeable bands, halts and delistings permit worse-than-1R losses or unresolved exposure. A touched price alone does not prove marketability or a queue fill.
- Same-bar entry/stop/target ordering uses sufficient chronology, explicit defensible bounds or unknown status. A conservative convention is a model assumption, not an observed sequence.
- Trails activate only after their input is known. Protection is not loosened to rescue a losing trade. Corporate-action price transformations preserve economic risk.
- Partials, cancellation/replacement, retries and duplicate messages preserve exact quantities and apply cash/cost movements once.
- Adds and simultaneous stock signals share cash, risk and exposure. Profitable stops do not make overnight risk disappear.
- Dated fees, spreads, slippage, impact, cash availability and action entitlements reconcile. Receivables are distinct from reusable settled cash.
- Real trades, historical simulated fills, bar proxies and synthetic mechanics fixtures are separately labeled. Final untradeable positions cannot receive imaginary liquidating fills.

Use a traceable reference replay first. Qualify faster/vectorized engines against its supported order/fill/accounting traces before large sweeps. Keep per-episode results separate from a funded chronological portfolio curve. Do not add asynchronous stock peaks and call the sum a portfolio peak.

## 7. Define “worked” before counting it

Choose and freeze a breakeven convention, success endpoint and measurement horizon. Report at least:

- Filled net win/loss/breakeven counts after the declared costs and slippage; distinct event, attempt and tranche counts.
- Net win rate with appropriate uncertainty and effective sample size; payoff ratio, net expectancy, profit factor and return distributions.
- Fixed initial-risk R per attempt, aggregate net cash P&L per event, and event-budget R under an independently fixed event denominator. Do not reset R after a trail, profitable add or retry.
- Gross versus net P&L, drawdown, loss tails, time under water, capital exposure/utilization, capacity, blocked/partial rates and turnover.
- All-event → qualified setup → confirmation → permissible order → fill → observed/unknown/censored outcome funnel.
- MFE/MAE and later drift as opportunity diagnostics. “Eventually rose 30%” is not a profitable fill-and-exit record.
- Coverage and precision by year, regime, issuer, liquidity, setup family and catalyst type. Tiny strata remain inconclusive.

For identification/confirmation comparisons, initially hold entry/management constant so the target does not change silently. Compare complete policies separately when changing entry, stop, adds or exit changes what “success” means.

For no-trade rules, measure coverage, missed winners, avoided losses, cash/time costs and event returns under a **fixed baseline counterfactual**. Do not choose a hindsight-best alternative entry/exit for each rejected case. Abstaining from everything produces no demonstrated edge.

## 8. Establish data splits and research controls

Create an exposure register: who/what has already seen each dataset, outcome, chart or score. The existing pilot is exposed development evidence.

Use chronological development data, appropriate inner selection/rolling validation, and one final untouched chronological evaluation interval with adequate follow-up. Fix boundaries from coverage before inspecting profitability. Group an event's attempts, adds and overlapping labels together; purge boundary leakage and embargo overlapping information/label horizons. A separate unseen-issuer test can assess cross-company generalization.

Use development data for pattern discovery and hypothesis generation. Validation used repeatedly to choose rules is model-selection evidence, not eternally unseen evidence. Record each exposure and account for repeated trials/multiple comparisons. Train-dependent feature bins, regimes, normalizations, confidence scores and thresholds must be fit without their evaluation outcomes.

Keep the final holdout inaccessible to the optimization loop until one frozen candidate and its report contract are selected. A database `SEALED` flag does not itself prevent reading stored prices/outcomes. Use a separately controlled evaluator/process and data-access boundary where available. If the environment cannot provide genuine isolation, or the agent has already seen the data, disclose the limitation and obtain genuinely new independent/forward evidence before a blind-validation claim. Do not relabel exposed data as unseen.

Reveal the final evaluation once. If it fails, preserve the failure. Any subsequent redesign makes that interval development evidence; it cannot be reused as a fresh final test. Forward shadow evaluation is another distinct evidence stage, not live trading authorization.

## 9. Run the improvement loop

Start with **Round 0**: verify sources/coverage and existing checks, reconcile the mental model, freeze the complete baseline and evaluation protocol, and run the baseline on the qualified development population. Save all event decisions and outcomes. If data cannot support a requested granularity, record the specific gap and continue independent work that remains valid.

For each subsequent round:

1. **Diagnose.** Compare winners, losers, non-triggers, market skips, policy/execution blocks and unknowns. Inspect matched conditions and distributions, not a few attractive charts. Classify data/implementation faults separately from strategy failures.
2. **Find a potential discriminator.** Examine pre-decision response strength, catalyst quality, base depth/duration, event age, extension, volume, stop width, entry clock, market/sector context, liquidity and costs. Show counts, uncertainty, confounding and stability. Post-outcome explanations are exploratory until translated into an available-time predictor.
3. **Register a falsifiable hypothesis.** State mechanism, the precise changed rule, expected benefit, plausible failure mode, applicable population, primary metric, risk/coverage constraints, effect/precision target, comparisons, number of trials and rejection/inconclusive criteria. Register before running it.
4. **Implement a minimal challenger.** Change one logical dimension first. Keep the data release, other rules, capital, cost/fill model and evaluation protocol comparable. Use ablations to show which component contributes. Study interactions only when justified and register every tested combination.
5. **Replay and reconcile.** Produce the same full cohort/decision/ledger records as the baseline, including failures and skipped opportunities. Compare on matched events and on the chronological portfolio where relevant. Run adverse friction, gap/fill uncertainty and capacity scenarios.
6. **Evaluate.** Use the declared protocol. Report net win-rate change together with expectancy, payoff, tail/drawdown, coverage, cost, concentration and uncertainty. Inspect neighboring parameters and influential issuers/events. Dependence across issuers and market dates must inform uncertainty; do not assume every trade is independent.
7. **Decide.** Mark the challenger `PROMOTE_RESEARCH`, `REJECT`, `INCONCLUSIVE` or `INVALID_RUN`. Promote only when the preregistered economic/risk/evidence conditions are met; a nicer chart or training score is insufficient. Keep the incumbent when evidence is insufficient.
8. **Persist and explain.** Record every tested configuration, failed run, code/data/version hash, decision and reason. Update the criteria-change log, coverage/failure map and next hypothesis queue. State exactly what was learned and what remains unknown.

If an engine/data bug is found, invalidate affected comparisons, create a corrected version, and rerun the incumbent and relevant challengers on the same corrected evidence. Do not attribute a bug's apparent improvement to a trading rule or silently delete the bad result.

## 10. Test each component systematically

Use a dependency order rather than optimizing every parameter together:

1. Event authentication, historical universe and point-in-time feature correctness.
2. Identification and conformance, with one fixed management package.
3. Entry clock, price bounds and execution feasibility on matched opportunities.
4. Initial stop and sizing jointly; a tighter stop changes quantity, churn and capital use.
5. Complete trail/partial/time/terminal exit packages on a frozen entry population.
6. Bounded pyramids and retries versus the no-add/one-attempt baseline.
7. Market/sector permissions, capacity, ranking and the combined funded portfolio.
8. Predeclared interactions, chronological/issuer generalization, stress and independent evaluation.

Use the existing H01–H10 questions in `03-backtest-and-experiments.md` as an initial hypothesis queue, not as established findings. Test the incremental benefit of finer context/confirmation data on comparable events: for example, whether a qualified intraday confirmation adds enough net value over a daily protocol to justify extra cost, latency and missingness. More granular data is not automatically stronger evidence.

Keep a written failure map for each step: which observable conditions support it, undermine it or remain untested. A filter that raises win rate by retaining a handful of already known winners is not sufficient evidence.

Pyramiding requires fresh confirmation, new tranche risk, cash/capacity checks and a shared event budget. Compare the full event P&L and funded exposure, including earlier losses and extra costs. Record rejected adds and no-add results. Never double-count overlapping family signals as independent funded positions.

If the intended mental model includes pyramiding or discretionary management, preserve that intent and formalize it explicitly. A no-add or fixed-exit control is a named comparator; do not silently present it as the complete intended model.

Market permission rules need exact observable inputs, recalculation/activation times and a bounded response: trade, skip, reduce prospective risk or review. Define separately whether a change affects existing holdings. Hindsight bull/bear labels may explain historical outcomes but cannot be used to predict an earlier trade unless their as-of construction is explicit.

## 11. Bounds and stopping conditions

Use these initial **engineering search limits**, not claimed statistical thresholds:

```yaml
campaign_limits:
  maximum_rounds: 10
  maximum_distinct_rule_configurations: 30
  maximum_active_hypotheses_per_round: 3
  final_holdout_reveals: 1
```

The configuration budget includes baseline, parameter cells, ablations, add/exit packages and model alternatives whose results influence selection. Log every engine run separately; running one configuration on several predefined folds does not create several independent hypotheses. Failed/abandoned evaluations remain recorded. Do not evade the budget with renamed campaigns or reused holdouts.

Before outcomes are evaluated, choose and record numerical promotion/risk/coverage/precision limits appropriate to a hypothetical research mandate. Do not infer actual account limits or tune acceptance thresholds after seeing performance. There is no universal minimum trade count or guaranteed useful win rate.

Stop the campaign when its registered budget is reached, its preregistered convergence/insufficient-evidence condition occurs, or required external data/access makes further valid work impossible. Checkpoint the best supported current rules and remaining hypotheses. Do not declare robustness merely because the loop has stopped. A later campaign must carry forward the full exposure/trial history.

Promotion requires adequate data, causal/conformant implementation, economically useful net results with declared uncertainty, acceptable risk/capacity/coverage, stability on the specified evaluations and the required independent evidence. Use `RESEARCH_CANDIDATE_ONLY` when those requirements are incomplete. Never guarantee performance across all future situations.

## 12. Persist a resumable research record

Create these campaign artifacts, with exact paths recorded in an index:

```text
autoresearch/
  README.md
  mental-model-rulebook.md
  rule-reconciliation.csv
  baseline-profile.json
  campaign-protocol.json
  data-coverage.md
  exposure-and-split-register.json
  hypotheses.jsonl
  trials.jsonl
  criteria-change-log.csv
  failure-patterns.md
  market-permission-rules.md
  champion-research-profile.json
  implementation/                 # versioned collection/features/replay/report code
  database/                       # additive campaign tables or campaign database
  releases/                       # immutable manifests and input versions
  rounds/round-000/                # baseline, then one directory per round
  final-evaluation/               # reveal/access/result audit, when legitimately run
  checkpoint.json
```

A hypothesis record must include ID, originating development observation, stage, exact predictor/change, available-time definition, target population, proposed mechanism, comparator, preregistered success/failure/inconclusive criteria and status. A trial must reference the hypothesis, full profile, code/data/fill/cost/capital versions, split, all measured results, warnings, failures and selection decision.

Each round report must include:

- Question and changed criterion, source/assumption status, before/after formulas and why the hypothesis was plausible.
- Full funnel and worked/did-not-work counts; net metrics and uncertainty, missing/censored evidence, regime/year/issuer/liquidity breakdown and cost/capacity sensitivity.
- Matched changes in executed trades, skipped opportunities, adds/exits, exposure and net cash results.
- Supporting and contradicting examples, with source evidence and causal decision traces. Selected examples illustrate the aggregate result; they do not replace it.
- Trial count/exposure history, promotion/rejection/inconclusive decision, limitations and the next useful hypothesis.

The checkpoint records campaign ID, phase, last completed round, incumbent and baseline hashes, pinned data/split versions, remaining trial budget, final-holdout exposure status, outstanding data gaps and an exact next command/action. Resume from it without resetting counters or reclassifying exposed data.

## 13. Begin execution

Inspect applicable repository instructions and the files above. Run the existing documented integrity checks to establish the starting state. Create the campaign index, rule reconciliation matrix, complete baseline profile, data/coverage audit, research objective, acceptance limits, search budget and split/exposure protocol.

Then implement or extend the missing collection, feature, database and replay components, run Round 0, diagnose its failures and carry out registered challenger rounds within the campaign bounds. Preserve existing sources and historical results. Do not stop at a plan when the data and tools permit valid execution.

Your status updates and final report must state separately: what was implemented, what data was actually collected, which experiments actually ran, the observed counts/results, what changed in the criteria, what independent evidence exists, and what remains provisional or blocked. Never describe proposed tests as passed, simulated fills as actual fills, a balanced casebook as a representative sample, or an optimized development result as a robust validated setup.
