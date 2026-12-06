# Research dimensions and initial hypotheses

Both implementation versions share this catalogue. Start with the [POC](poc/README.md), execute existing rules first, and select a few questions from observed failures or credible mechanisms. The [full version](full/README.md) expands coverage as data and research justify it. Neither version must implement all dimensions before its first experiment.

This is an extensible research registry, not a list of 48 mandatory entry filters. All 48 hypotheses below are **proposed and untested**. A field being measurable does not imply it predicts returns. Integrity requirements cannot be optimized away for better P&L.

The machine-readable authority is [dimensions.json](dimensions.json). Each dimension must eventually have a versioned feature specification, data-readiness assessment, registered test, evidence IDs and a supported/unsupported/inconclusive finding. `current_readiness` describes the present workspace, not a completed implementation.

The user’s ten questions map to RD01–06 (event), RD07–18 (identification/confirmation), RD18/RD24 (granularity), RD19–24 (entry), RD25–26 (stop/size), RD28 (trail), RD30 (adds), RD27/RD29/RD31–33 (exit/lifecycle), and RD37–42 (situation). RD34–36 and RD43–48 cover portfolio and inference requirements that a chart-by-chart study misses.

For every alpha/policy study: name a frozen comparator, primary net economic metric, guardrails, population, decision clock and failure condition before running it. Observational differences generate hypotheses; they do not prove that a feature caused success. Full contract and promotion rules are in [the architecture](03-architecture-and-contracts.md) and [research protocol](04-research-and-learning.md).

## G01: Evidence and business mechanism

### RD01 — Event provenance and knowledge clock

**RH01 · INTEGRITY · PROPOSED_UNTESTED**

Original, unrevised event evidence with conservative availability reduces false EP classifications.

- Measure: publication precision; first receipt; version; issuer match; extraction confidence.
- Data and clock: Original exchange/company objects, receipts, amendments and extraction audit; use max(public availability, receipt) for prospective replay and label reconstructed historical clocks separately.
- Test/falsifier: Compare adjudicated event matches and chronology violations; any future revision or falsely precise timestamp invalidates the affected release, irrespective of P&L.
- Present readiness: Pilot dates only; receipts/revision history incomplete.
- Owners: RC01, RC04.

### RD02 — Economic newness versus repeated news

**RH02 · ALPHA · PROPOSED_UNTESTED**

New material information has more incremental response than recycled headlines.

- Measure: semantic duplicate cluster; prior disclosure age; incremental fact change.
- Data and clock: Only documents available before decision; retain earlier disclosure versions and cross-source identities.
- Test/falsifier: Compare fresh versus repeated facts within event type and period; reject the filter if net expectancy or useful coverage does not improve after deduplication.
- Present readiness: Needs broad event/document archive.
- Owners: RC03, RC04.

### RD03 — Catalyst materiality

**RH03 · ALPHA · PROPOSED_UNTESTED**

Event size relative to the business distinguishes meaningful catalysts from attention alone.

- Measure: order value / trailing revenue; earnings revision / size; catalyst category.
- Data and clock: Use pre-event denominators, currency and scope; unknown order duration or unverified value stays unknown.
- Test/falsifier: Predeclare event-specific bins and matched controls; falsified by no stable incremental benefit or concentration in one issuer/event.
- Present readiness: Needs point-in-time fundamentals.
- Owners: RC03, RC05.

### RD04 — Surprise relative to expectations

**RH04 · ALPHA · PROPOSED_UNTESTED**

A genuine expectations gap explains more than absolute growth.

- Measure: consensus snapshot age; historical seasonal surprise; guidance change.
- Data and clock: Historical consensus only when licensed and timestamped; seasonal surprise is separately named, never substituted as consensus.
- Test/falsifier: Compare surprise features against growth-only baseline on eligible coverage; reject if apparent lift vanishes outside covered large caps.
- Present readiness: Consensus coverage unresolved.
- Owners: RC03, RC05.

### RD05 — Recurring financial quality

**RH05 · ALPHA · PROPOSED_UNTESTED**

Operating improvement has more durable follow-through than exceptional-item EPS spikes.

- Measure: revenue; operating margin; operating cash flow; exceptional share; EPS sign state.
- Data and clock: Read original consolidated/standalone periods without mixing; growth from negative or near-zero bases gets explicit sign categories.
- Test/falsifier: Test incremental net expectancy with missingness and sample composition reported; reject if exclusions remove winners without improving risk-adjusted outcomes.
- Present readiness: Needs extracted original statements.
- Owners: RC03, RC05.

### RD06 — Issuer and business state

**RH06 · ALPHA · PROPOSED_UNTESTED**

Listing age, restructuring and business changes alter event comparability and continuation risk.

- Measure: listing age; business model; governance/audit flags; insolvency; float changes.
- Data and clock: Historical classifications and public status at decision, including delisted/merged names.
- Test/falsifier: Use issuer-disjoint and time-disjoint checks; reject business-state filter if unstable or dependent on current survivor lists.
- Present readiness: Historical master incomplete.
- Owners: RC02, RC05.

## G02: Initial response and context

### RD07 — Pre-event neglect and trend

**RH07 · ALPHA · PROPOSED_UNTESTED**

Neglected stocks and already extended leaders respond differently to new information.

- Measure: pre-event returns; distance from highs; turnover trend; prior catalyst count.
- Data and clock: All windows end before event availability; no retrospectively chosen pre-event anchor.
- Test/falsifier: Compare named neglect/trend buckets with turnover-matched controls; no monotone relationship is required; reject unreplicated bucket benefit.
- Present readiness: Pilot prices narrow; broad history needed.
- Owners: RC05.

### RD08 — Initial reaction path and anchor

**RH08 · ALPHA · PROPOSED_UNTESTED**

Reaction shape, rather than a mandatory gap, distinguishes continuation, pullback and quiet-response families.

- Measure: event-session gap; range; close location; delay; reaction anchor.
- Data and clock: Map after-hours events to the next eligible session; only completed observations define a daily anchor; intraday requires qualified bars.
- Test/falsifier: Compare separate FT/PB/FR/DR cohorts and fixed anchor variants; reject definitions that depend on later highs or merge incompatible families.
- Present readiness: Daily seed exists; intraday not qualified.
- Owners: RC03, RC05.

### RD09 — Initial relative volume

**RH09 · ALPHA · PROPOSED_UNTESTED**

A response unusual for that stock is more useful than an absolute-volume threshold.

- Measure: relative volume; traded value; free-float turnover; history length.
- Data and clock: Use preceding-session denominators excluding the event bar; intraday compare elapsed time against past equivalent clock buckets.
- Test/falsifier: Test after controlling for size/liquidity and event category; reject if results are only spread/capacity effects or fail net costs.
- Present readiness: Daily volume seed; float/history gaps.
- Owners: RC05.

### RD10 — Reaction durability and price acceptance

**RH10 · ALPHA · PROPOSED_UNTESTED**

Holding the initial repricing conveys information beyond a large one-day return.

- Measure: close location; retracement; sessions above reaction level; gap retention.
- Data and clock: Each update uses observations available then; do not define acceptance by the eventual breakout.
- Test/falsifier: Incremental ablation versus reaction size alone; reject if the confirmation delay removes more expectancy than it adds.
- Present readiness: Requires wider daily cohort.
- Owners: RC05.

### RD11 — Style and tradability population

**RH11 · POLICY · PROPOSED_UNTESTED**

Setup thresholds may need to differ across liquidity, capitalization and listing-age populations.

- Measure: historical market cap; turnover; price; listing age; availability rates.
- Data and clock: Use historical shares/float and membership; retain ineligible names in the funnel with reason codes.
- Test/falsifier: Compare one frozen conditional policy against pooled rules, with capacity and coverage; reject sparse style-specific exceptions.
- Present readiness: Historical shares and universe needed.
- Owners: RC02, RC06.

### RD12 — Competing catalysts and event congestion

**RH12 · ALPHA · PROPOSED_UNTESTED**

Overlapping disclosures change attribution and may invalidate an old setup.

- Measure: new disclosure count; same-day event bundle; days to scheduled results.
- Data and clock: Only announced dates and events known then; future actual release dates cannot be assumed known.
- Test/falsifier: Compare bundled, isolated and superseded episodes; reject if benefit disappears when duplicate episodes and shared exposure are removed.
- Present readiness: Needs complete event calendar.
- Owners: RC04, RC05.

## G03: Formation and structure

### RD13 — Base and pullback geometry

**RH13 · ALPHA · PROPOSED_UNTESTED**

A reproducibly bounded consolidation identifies a better trade location than visually selected bases.

- Measure: base length/depth; touches; slope; range overlap; pullback depth.
- Data and clock: Causal grammar with a start rule and frozen levels; any anchor revision creates a new structure version.
- Test/falsifier: Blind agreement study plus out-of-sample strategy comparison; fail if humans/code disagree materially or benefit requires future-defined pivots.
- Present readiness: Source-informed grammar unresolved.
- Owners: RC03, RC06.

### RD14 — Volatility contraction

**RH14 · ALPHA · PROPOSED_UNTESTED**

Contraction relative to the stock's own volatility improves entry efficiency.

- Measure: ATR ratio; range compression; realized volatility; stop distance.
- Data and clock: Lagged normalization, minimum history and missingness rules; completed bars only.
- Test/falsifier: Add one contraction condition at a time; reject if it merely tightens stops and inflates R without improving net portfolio outcomes.
- Present readiness: Needs baseline and broader cohort.
- Owners: RC05.

### RD15 — Volume contraction and renewal

**RH15 · ALPHA · PROPOSED_UNTESTED**

Quiet formation followed by renewed demand is useful beyond initial event volume.

- Measure: base / prior turnover; breakout relative volume; up/down volume.
- Data and clock: Daily breakout volume is known after close; intraday uses elapsed-time denominators and a later executable action.
- Test/falsifier: Compare pre-entry-only volume rules against price-only, including missed breakouts; reject same-close or final-volume leakage.
- Present readiness: Daily possible; intraday unqualified.
- Owners: RC05.

### RD16 — Relative-strength trajectory

**RH16 · ALPHA · PROPOSED_UNTESTED**

Improving strength versus market and sector helps distinguish leadership from a broad rally.

- Measure: lagged stock-minus-index returns; RS slope; rank; sector-relative return.
- Data and clock: Point-in-time universe for ranks; identical observation clocks for stock and benchmark.
- Test/falsifier: Ablate market/sector relative features separately; reject if the effect is only market beta or unstable ranking coverage.
- Present readiness: Historical sector mapping needed.
- Owners: RC05.

### RD17 — Overhead supply and extension

**RH17 · ALPHA · PROPOSED_UNTESTED**

Distance to prior congestion and event/base extension affects payoff and failed breakouts.

- Measure: distance to prior highs; congestion zones; advance in ATR; adverse volume zones.
- Data and clock: Only prior bars and declared causal zone algorithm; no claim that bars reveal institutional inventory.
- Test/falsifier: Compare bounded-extension versus unrestricted entries with missed-winner costs; reject if payoff reduction exceeds avoided losses.
- Present readiness: Requires qualified longer history.
- Owners: RC05, RC06.

### RD18 — Anchors and multi-timeframe agreement

**RH18 · ALPHA · PROPOSED_UNTESTED**

Weekly context and causal daily/intraday levels can improve timing without hindsight.

- Measure: completed weekly trend; daily structure; intraday reclaim; anchor age.
- Data and clock: Incomplete weekly bars remain partial; daily-derived levels cannot be traded before availability; record each feature clock.
- Test/falsifier: Factorial test limited to registered combinations; reject if complexity or delay erases benefit or signal depends on future swing labels.
- Present readiness: Weekly feasible; intraday data gate.
- Owners: RC03, RC05.

## G04: Entry and execution

### RD19 — Trigger family and order intent

**RH19 · POLICY · PROPOSED_UNTESTED**

Breakout, reclaim and pullback triggers offer different expectancy/fill trade-offs.

- Measure: trigger level; confirmation rule; order type; expiration; family.
- Data and clock: A trigger is an intent, not a fill; a close-derived trigger acts no earlier than the next eligible opportunity.
- Test/falsifier: Compare complete entry packages on identical opportunities and separate families; reject better-looking results that rely on impossible fills.
- Present readiness: Entry grammar unresolved.
- Owners: RC06, RC07.

### RD20 — Confirmation versus lateness

**RH20 · POLICY · PROPOSED_UNTESTED**

Extra confirmation helps only when avoided false starts exceed lost payoff and missed trades.

- Measure: delay; entry extension; false starts; opportunity coverage; net expectancy.
- Data and clock: Each confirmation must be available before the actionable entry price; preserve the unrestricted opportunity set.
- Test/falsifier: Paired opportunity study plus funded replay; reject confirmation if lift is only conditional win-rate selection with worse net economics.
- Present readiness: Needs baseline and realistic fills.
- Owners: RC06, RC08.

### RD21 — Price bounds and next-open scenarios

**RH21 · EXECUTION · PROPOSED_UNTESTED**

A bounded gap/extension protocol avoids poor trades without discarding most large winners.

- Measure: gap; maximum executable price; cancel/timeout; flat/down/up scenario.
- Data and clock: Rules fixed before open; no automatic preference for a gap direction; gap reversal requires observed confirmation.
- Test/falsifier: Replay all scenario branches and canceled opportunities; reject thresholds sensitive to one gap or unobserved opening sequence.
- Present readiness: Historical opening/intraday coverage gate.
- Owners: RC06, RC07.

### RD22 — Spread, impact and capacity

**RH22 · EXECUTION · PROPOSED_UNTESTED**

An edge survives only at realistic order size relative to available liquidity.

- Measure: spread; participation; impact curve; fill fraction; delay; capacity frontier.
- Data and clock: Quote/trade evidence where available; daily OHLCV cannot certify spread, queue or impact; stress assumptions explicitly.
- Test/falsifier: Net expectancy/capacity sensitivity; fail executable-edge claim if reasonable adverse assumptions remove it.
- Present readiness: Quote/fill evidence unavailable.
- Owners: RC02, RC07.

### RD23 — Bands, halts, product and route

**RH23 · EXECUTION · PROPOSED_UNTESTED**

Historical exchange and product constraints materially change entries and exits.

- Measure: dated bands; suspensions; auction state; tick/lot; delivery eligibility.
- Data and clock: Historical reference release, not current instrument master; a bar touching a circuit is not proof of fill or no fill.
- Test/falsifier: Adversarial replay and unknown-fill bounds; fail engine if it fabricates fills or flattens an untradeable position.
- Present readiness: Historical restrictions incomplete.
- Owners: RC02, RC07.

### RD24 — Granularity, latency and attention

**RH24 · EXECUTION · PROPOSED_UNTESTED**

Finer data and faster action add value only after data, friction and operational costs.

- Measure: daily/15m/5m/1m; decision latency; alerts; manual interventions.
- Data and clock: Qualified clocks/session coverage; replay delay distributions fixed from measured or clearly hypothetical evidence.
- Test/falsifier: Compare same decision family across data resolutions and latency stress; reject extra granularity if gain fails net cost/workload constraints.
- Present readiness: Daily pilot only; latency unmeasured.
- Owners: RC05, RC07.

## G05: Risk and trade management

### RD25 — Initial structural and volatility stop

**RH25 · POLICY · PROPOSED_UNTESTED**

Stop placement must trade off genuine invalidation, noise and executable gap loss.

- Measure: structure level; ATR buffer; risk distance; gap loss; MAE.
- Data and clock: Level and sizing frozen at intent; adjusted coordinates translated to contemporaneous tradable prices.
- Test/falsifier: Compare structural/volatility/hybrid packages with matched risk and capacity; reject apparent improvement from stop clipping or altered denominators.
- Present readiness: Stop grammar unresolved.
- Owners: RC06, RC07.

### RD26 — Position sizing and risk allocation

**RH26 · POLICY · PROPOSED_UNTESTED**

Volatility/capacity-aware sizing improves funded outcomes over independent equal-risk episodes.

- Measure: planned cash risk; gap stress; quantity; concentration; available cash.
- Data and clock: Research capital/risk assumptions versioned separately from actual account policy; recheck at each fill.
- Test/falsifier: Replay funded portfolios under the same cash constraints; reject if gain comes only from leverage or one concentrated winner.
- Present readiness: Pilot independent episodes only.
- Owners: RC06, RC07.

### RD27 — Early failure and time hazard

**RH27 · POLICY · PROPOSED_UNTESTED**

Failure to progress or hold a level can justify an early exit, but early MAE alone is hindsight.

- Measure: time to progress; stalled bars; reclaim failure; conditional hazard.
- Data and clock: A failure condition is observed before exit intent; MFE/MAE after entry are diagnostics, not future inputs.
- Test/falsifier: Test registered time/failure exits versus same baseline; reject if whipsaws and re-entry costs outweigh reduced losses.
- Present readiness: Needs completed lifecycle labels.
- Owners: RC06, RC08.

### RD28 — Trailing and adaptive management

**RH28 · POLICY · PROPOSED_UNTESTED**

A small predeclared management package can protect gains without excessive trend truncation.

- Measure: structural trail; MA/ATR trail; update clock; MFE giveback; capture.
- Data and clock: Trail activation after observation; new stop effective only after allowed latency; frozen state transitions.
- Test/falsifier: Compare fixed packages and one lagged adaptive selector; reject post-hoc best-trail selection or fragility to one trend.
- Present readiness: Management package unresolved.
- Owners: RC06, RC07.

### RD29 — Partial profits, targets and exit capture

**RH29 · POLICY · PROPOSED_UNTESTED**

Partial exits improve drawdown only if they compensate for lost right-tail returns and added costs.

- Measure: fraction/target; net exit capture; skew; turnover; final liquidation state.
- Data and clock: Only predeclared tranches; mark unresolved positions separately from forced liquidation at an invented price.
- Test/falsifier: Paired funded replay, remove largest winners and cost stress; reject higher win rate with inferior expectancy or tail behavior.
- Present readiness: Needs package and fill engine.
- Owners: RC06, RC08.

### RD30 — Pyramiding and shared risk

**RH30 · POLICY · PROPOSED_UNTESTED**

Adds on new structures can improve return if total correlated downside remains controlled.

- Measure: add trigger; add stop; aggregate stop/gap risk; cash; incremental P&L.
- Data and clock: Each add is a new intent linked to the episode; unrealized profit is not risk-free funding.
- Test/falsifier: Compare no-add baseline versus bounded adds, including failed adds; reject if aggregate risk/cost breaches or a single trend dominates.
- Present readiness: Pilot has no adds.
- Owners: RC06, RC07.

## G06: Event lifecycle and portfolio

### RD31 — Retries, reset and episode expiry

**RH31 · POLICY · PROPOSED_UNTESTED**

Limited fresh attempts can rescue valid setups without double-counting events or repeated stop-outs.

- Measure: attempt number; new structure; elapsed sessions; expiry; net episode P&L.
- Data and clock: New attempt requires an explicit causal reset and remaining event validity; all attempts share one event/cluster identity.
- Test/falsifier: Event-level comparison of no retry versus bounded retry; reject trade-win improvement with worse event P&L or exposure duplication.
- Present readiness: Pilot has no retries.
- Owners: RC04, RC06.

### RD32 — New catalysts and overnight carry

**RH32 · POLICY · PROPOSED_UNTESTED**

Known upcoming events and superseding news should alter carry risk or terminate old hypotheses.

- Measure: announced calendar; exposure overnight; new catalyst; gap stress.
- Data and clock: Only calendar announcements available then; unexpected later news is a realized hazard, not a prior exclusion.
- Test/falsifier: Compare frozen carry/supersession rules; reject if benefits require hindsight knowledge of exact earnings dates or adverse news.
- Present readiness: Calendar history needed.
- Owners: RC04, RC06.

### RD33 — Corporate actions and entitlements

**RH33 · INTEGRITY · PROPOSED_UNTESTED**

Correct action and cash treatment prevents artificial price signals and P&L.

- Measure: split/bonus factors; dividends; rights; merger/delist cash; positions.
- Data and clock: Preserve raw prices, announcement/effective dates and revision clocks; adjustments for analysis cannot rewrite historical fills.
- Test/falsifier: Accounting fixtures and independent reference reconciliation; any unexplained artificial profit or lost entitlement blocks release.
- Present readiness: Full action history incomplete.
- Owners: RC02, RC07.

### RD34 — Ranking and cash competition

**RH34 · POLICY · PROPOSED_UNTESTED**

Selecting among concurrent candidates changes the result relative to independent episode tests.

- Measure: candidate rank; tie-break; cash queue; rejected opportunity; turnover.
- Data and clock: Cross-sectional ranks use the available candidate population and deterministic tie-breaks; cash/settlement state at action.
- Test/falsifier: Compare complete funded policies, including skips and idle cash; reject cherry-picked per-trade gains that vanish under simultaneous signals.
- Present readiness: Portfolio engine absent.
- Owners: RC06, RC07.

### RD35 — Correlated and concentrated tail risk

**RH35 · POLICY · PROPOSED_UNTESTED**

Cluster limits can reduce correlated failures while preserving useful opportunity coverage.

- Measure: issuer/sector exposure; rolling correlation; stress loss; drawdown duration.
- Data and clock: Lagged correlations; no future crisis labels; risk limits fixed independently of outcome tuning.
- Test/falsifier: Stress multi-name gap/circuit scenarios plus historical portfolios; reject if risk reduction is only less invested time with worse declared objectives.
- Present readiness: Broad universe/history needed.
- Owners: RC05, RC07.

### RD36 — Fees, cash settlement and turnover

**RH36 · EXECUTION · PROPOSED_UNTESTED**

Apparent gross edge survives only if dated charges and investable cash are modeled.

- Measure: brokerage; taxes; statutory charges; rounding; settlement; turnover.
- Data and clock: Effective-dated verified schedules by product/exchange; unspecified items remain assumptions with bounds.
- Test/falsifier: Reconcile charge/settlement fixtures and net-cost frontier; fail edge claim if plausible friction removes it.
- Present readiness: Pilot proxy costs only.
- Owners: RC02, RC07.

## G07: Market situation and abstention

### RD37 — Market trend and market exposure

**RH37 · ALPHA · PROPOSED_UNTESTED**

Lagged index state can identify when continuation risk is favorable.

- Measure: index MA/trend; drawdown; return; participation; beta exposure.
- Data and clock: Use index history available then; distributions and trend states computed causally.
- Test/falsifier: Compare filtered strategy to same baseline and exposure/time-matched alternatives; reject simple market-timing gain misattributed to stock selection.
- Present readiness: Index series not pilot-qualified.
- Owners: RC05, RC08.

### RD38 — Historical breadth

**RH38 · ALPHA · PROPOSED_UNTESTED**

Broad participation may support follow-through beyond index returns.

- Measure: advance/decline; percent above MAs; new highs/lows; coverage fraction.
- Data and clock: Point-in-time eligible universe including exits/delistings; stale/missing names reported in denominator.
- Test/falsifier: Incremental test versus index-only state with missing-data stress; reject if lift comes from current constituents or survivor bias.
- Present readiness: PIT broad universe needed.
- Owners: RC02, RC05.

### RD39 — Sector and peer leadership

**RH39 · ALPHA · PROPOSED_UNTESTED**

Peer participation can distinguish industry repricing from isolated noise.

- Measure: sector-relative return; peer event clusters; group breadth; leadership rank.
- Data and clock: Historical sector/peer definitions; classify before outcome and retain changes.
- Test/falsifier: Time/sector-disjoint checks and ablation versus market state; reject if concentrated in one hand-selected sector cycle.
- Present readiness: Historical group mapping needed.
- Owners: RC02, RC05.

### RD40 — Volatility and correlation regime

**RH40 · ALPHA · PROPOSED_UNTESTED**

A small number of lagged volatility states may justify different risk or no-trade rules.

- Measure: realized volatility; VIX if available; dispersion; correlation; transition.
- Data and clock: Fit state boundaries on training only; no full-history normalized clusters or future regime labels.
- Test/falsifier: Evaluate one frozen state selector plus child policies as a whole; reject if state switching and complexity erase gains.
- Present readiness: Qualified index/cross-section needed.
- Owners: RC05, RC06.

### RD41 — Calendar, macro and cross-asset risk

**RH41 · ALPHA · PROPOSED_UNTESTED**

Known scheduled events or externally observable stress can change overnight risk.

- Measure: announced policy/calendar; holidays; oil/FX/global move; session clock.
- Data and clock: Vintage announcements and actual time-zone availability; do not use foreign-session closing values before they existed.
- Test/falsifier: Test small predeclared mechanisms after index controls; reject data-mined calendar anecdotes or unavailable macro vintages.
- Present readiness: Vintage feeds unresolved.
- Owners: RC04, RC05.

### RD42 — Conditional abstention and meta-policy

**RH42 · POLICY · PROPOSED_UNTESTED**

A frozen trade/no-trade policy can improve net utility without pretending to work in every state.

- Measure: reason-coded skip; coverage; avoided losses; missed winners; selector complexity.
- Data and clock: All state inputs causal; data-unavailable, risk-blocked and market-skip are separate outcomes.
- Test/falsifier: Compare entire meta-policy to frozen baseline on identical eligible population; reject hindsight stitching, tiny selected coverage or unsupported regimes.
- Present readiness: Depends on validated child policies.
- Owners: RC06, RC11.

## G08: Inference and research operations

### RD43 — Semantic identity and blinded annotation

**RH43 · INFERENCE · PROPOSED_UNTESTED**

Outcome-blind labels measure whether the machine recognizes our setup rather than hindsight winners.

- Measure: dual labels; disagreement; adjudication; precision/recall; reviewer confidence.
- Data and clock: Review packets cut at decision time; future outcomes hidden; record reviewer exposure and adjudication rationale.
- Test/falsifier: Compare inter-reviewer reliability and code agreement; poor agreement blocks definitive setup-accuracy claims and triggers ontology repair.
- Present readiness: Annotation protocol not implemented.
- Owners: RC04, RC08.

### RD44 — Controls, deduplication and funnel attribution

**RH44 · INFERENCE · PROPOSED_UNTESTED**

Matched controls and full denominators distinguish setup edge from market drift and selection effects.

- Measure: all event/candidate counts; duplicates; matched non-EP; timing placebo; stage attrition.
- Data and clock: Controls chosen with pre-decision covariates; repeated attempts and shared events remain clustered.
- Test/falsifier: Compare against cash, market/exposure matched and simple price/volume baselines; reject setup-specific claim when controls explain it.
- Present readiness: Pilot outcome-selected; new cohort needed.
- Owners: RC04, RC08.

### RD45 — Uncertainty and generalization

**RH45 · INFERENCE · PROPOSED_UNTESTED**

Apparent edge needs enough independent evidence across time and issuers to justify deployment.

- Measure: clustered intervals; effective sample; year/issuer/liquidity support; loss tails.
- Data and clock: Predeclare sampling units, horizons and censoring; estimate dependence from permitted development evidence.
- Test/falsifier: Chronological/issuer tests with block/cluster uncertainty and sensitivity; inconclusive where support is sparse, not automatically passed.
- Present readiness: Pilot too narrow for inference.
- Owners: RC08, RC11.

### RD46 — Complexity and adaptive multiple testing

**RH46 · INFERENCE · PROPOSED_UNTESTED**

Trial and information-exposure limits reduce adaptive overfit more reliably than remembering only winning changes.

- Measure: all attempted variants; external peeks; parameters; selection process; holdout consumption.
- Data and clock: Ledger written before evaluation; log human charts, subgroup scans and failed variants; final data isolated from proposer.
- Test/falsifier: Replay selection procedure in nested windows and compare simple controls; reject unregistered search or reused final data as fresh validation.
- Present readiness: No production exposure controller.
- Owners: RC10, RC11.

### RD47 — Freshness, drift and operational reliability

**RH47 · OPERATIONS · PROPOSED_UNTESTED**

A valid research result can degrade through data changes, implementation mismatch or changing markets.

- Measure: staleness; missingness; feature drift; shadow/live-research divergence; loss process.
- Data and clock: Reference distributions frozen at release; alerts use observed data and scheduled, versioned monitoring rules.
- Test/falsifier: Inject stale/revised data and monitor forward shadow without retuning on its final test window; fail stale/incorrect outputs, investigate noisy performance alerts.
- Present readiness: Forward receipts and monitoring absent.
- Owners: RC01, RC13.

### RD48 — Research value, cost and blind spots

**RH48 · OPERATIONS · PROPOSED_UNTESTED**

Research should allocate effort to plausible, informative and feasible questions instead of repeatedly tuning easy thresholds.

- Measure: coverage by dimension; unresolved assumptions; information gain proxy; time/data/compute cost.
- Data and clock: Priority recorded before results; proposals keep ancestry and negative evidence; registry permits new dimensions with review.
- Test/falsifier: Compare queue decisions to completed learning and blind-spot closure; never treat a fitted priority score as trading alpha or require all 48 filters in one rule.
- Present readiness: Planning registry supplied; allocator not built.
- Owners: RC09, RC10.

## Extending the registry

Add a new RD/RH identity when a credible mechanism is missing: participant behavior, information diffusion, fund ownership, borrowing, auction behavior or a new instrument may warrant separate studies. Do not infer institutional accumulation from volume alone. Ownership/flow data need their own publication clocks and historical coverage before use. A new feature must declare economic meaning, availability, unit, dependencies, missingness, computation, validation and search cost. Register it as untested; never backfill a success story into an old preregistration.

Coverage means each dimension is implemented, researched, deferred for a stated reason, unsupported, or currently unmeasurable. It does not mean forcing all available features into an opaque score. Track dimension interactions as separately budgeted hypotheses; begin with additive ablations and only test a few mechanism-supported pairs.
