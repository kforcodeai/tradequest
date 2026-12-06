# Backtesting delayed EP and discovering conditional edge

[Research index](README.md). This is an experiment and simulator specification. **No empirical criterion is identified as successful or unsuccessful yet.** All proposed rules below are research hypotheses, with numerical choices to be registered before a run. The current [V04 draft](../source-informed-profile.json) remains incomplete and non-executable.

The subsequent [casebook pilot](05-pilot-casebook.md) implements one separately named, restricted hypothesis and ten selected examples. Its historical simulations demonstrate mechanics and data gaps; their selection and fill/cost assumptions do not satisfy the validation protocol below.

## Separate identification, prediction and execution

An event can produce a strong later move without having offered our selected entry. A valid signal can lose. A profitable-looking signal can be impossible to fill. Evaluate these separately:

| Layer | Question | Denominator |
|---|---|---|
| Event | Did an authenticated catalyst precede abnormal later movement? | All eligible events with adequate follow-up, plus missing/censored counts |
| Setup | Could the frozen rule identify a delayed structure using only available information? | All event episodes, including no setup |
| Signal | Did the specified confirmation occur before expiry? | Qualified setups, including non-triggers |
| Execution | Could the specified order fill within price, time, liquidity and portfolio limits? | Triggered attempts, including blocked/partial/unknown fills |
| Trade | What happened to filled exposure under the selected management package? | Filled attempts; event-level retries/adds also aggregated |
| Portfolio | What could one funded account actually hold through overlapping signals? | One chronological capital/cash ledger with all allocation conflicts |

Keep V04 continuation, V05 pullback, V06 reset and the older V09 quiet-response comparator separate. A change of entry family creates a separate profile. Next-session delayed entry can be a legitimate study bucket; it does not remove the need for a defined structure and causal confirmation.

## Stage A: event study before strategy optimization

For every event, use a declared pre-event reference and first eligible response session. Measure event-relative price/total returns over preregistered horizons—an initial proposal is 1, 5, 10, 20 and 60 eligible sessions—with market/sector-relative returns, excursions and missing/censored status. Intraday releases have their own anchoring protocol. Horizons are descriptive outputs, not a permission to buy at the retrospective best timestamp.

Compute later excursion after an explicitly defined observation/entry reference, with action-aware prices. Save the time of MFE/MAE and both the raw and normalized measure. Future extrema belong only in outcome tables. “MFE ≥ 3R” is an opportunity diagnostic, not a realized +3R result or proof that the stop was avoided before that high.

Use controls that answer different questions: authenticated events without an initial strong reaction; matched non-event technical breakouts with the same lagged cap/liquidity/market regime; sector and market benchmarks; and the same event under alternative frozen delayed-entry protocols. Matching uses pre-event information, not the subsequent move. Exclude/flag controls contaminated by nearby catalysts under a declared overlap window. These comparisons show association and incremental predictive value, not proof that a catalyst caused a rally.

## Stage B: freeze an executable hypothesis

Each profile needs every field below before it can produce a strategy result. A draft may create case labels, but the replay service must reject it as a trading policy.

| Step | Specification to freeze | Proposed implementation and main trap |
|---|---|---|
| Universe | Venue/type, historical membership, price/liquidity eligibility and cutoff | Join effective-dated reference data; never today's survivor list |
| Event authentication | Catalyst class, original/corrected filing rules, availability basis/lag | Deterministic event parser plus reviewed exceptions; date-only release cannot become a pre-open signal |
| Initial reaction | Return/gap/range/RVOL formulas, reference session, strong/quiet buckets | Store continuous response first; no claim one selected threshold is established by a video |
| Delay/window | Earliest eligible decision, event age, review/expiry and competing catalyst policy | Calendar-session counters; retain next-session entries as a separate timing bucket |
| Structure | Base/pullback grammar, lookback, allowed depth, consolidation/volume constraints | Compute only on completed available bars; retrospective hand-drawn “obvious bases” require blind replay labels |
| Confirmation | Close-confirmed next-open, predeclared resting trigger, or intraday bar protocol | Separate profile per protocol; full-day volume cannot qualify a morning trigger |
| Entry | Trigger, buffer, activation, order type, maximum price, valid session/time and partial-fill rules | A touched high alone does not guarantee a fill; gap beyond maximum price is skipped/recorded |
| Initial stop | Structural anchor, buffer, rounding, width/capacity rejection and gap behavior | Anchor must exist before order activation; a forced tight percentage is a different hypothesis |
| Size/risk | Research capital, fixed initial-risk convention, cash, exposure, sector/event/portfolio limits | Explicit research assumptions, independent of the user's unset real account policy |
| Trail | Candidate rule, review clock, activation time, monotonicity and corporate-action transformation | New close-derived trail becomes active later; never apply today's newly known low to today's earlier price path |
| Add | New structure/trigger, maximum number, risk/cash recomputation and shared event budget | Begin the baseline with adds disabled; an add is a separately funded decision, not “free” paper profit |
| Exit | Initial protection, failure/time/target/trend rules, precedence and session-end handling | No retrospective choice of the best exit; no forced liquid fill in a locked/missing final bar |
| Retry | Maximum attempts, cooldown, new structure, expiry and cumulative event loss | Re-entry retains original catalyst lineage and prior losses |
| Ambiguity | Missing bars, same-bar trigger/stop/target sequence, stale data and bounds | Explicit unknown/no-fill/conservative paths rather than invented chronology |

A simple baseline worth specifying first is **one entry, no adds, daily close confirmation followed by next eligible open within a maximum fill bound, a pre-existing structural stop, one deterministic trail and a maximum holding window**. It is an engineering proposal. Exact base formula, stop buffer, trail rule, expiry and numerical cutoffs are not adopted by this document.

For a mechanical base candidate, enumerate a finite set of past-only windows ending at the latest completed bar, calculate their high/low/depth/contraction, and apply a frozen tie-break. Avoid letting a later breakout retrospectively choose which earlier window “was the base.” Keep touch/reclaim pullbacks and reset structures in different profiles. For subjective labels, give reviewers only a chart ending at the decision cutoff, a fixed rubric and no later outcome. Log disagreement; do not backdate a review performed after seeing the full chart into a historical signal.

## Causal replay sequence

For each actual historical session/bar in time order:

1. Apply eligible reference/action/cash events and newly available filings. Verify data completeness and the instrument's trading state.
2. Activate previously generated orders and protection at their specified time. Orders cannot use the current bar's final high/low/volume to decide an earlier action.
3. Process eligible resting orders/fills using finer chronology where available; record rejects, partials, blocked queues, stale quotes and uncertain sequences.
4. Apply position, cost and cash movements once per execution; reserve resources for pending orders according to policy.
5. At bar completion plus processing lag, calculate available features, evaluate watch/entry/exit/trailing/add rules and create future-effective decisions.
6. Mark remaining positions, including untradeable ones, and append the complete decision/reason trail. Never remove a position because its watchlist row expired.

Daily close confirmation and next-open execution need different prices and timestamps. A pre-existing intraday trigger can use only information available before it was activated. If an order uses completed-session RVOL, it cannot fill earlier in that same session. Higher-timeframe indicators become available only when their defining bar is complete under the selected protocol.

## Fills, gaps, bands and costs

For a long position with a resting sell stop, an adverse open through the stop is an open/next available marketable execution candidate, with adverse friction; the stop price is not a guaranteed loss cap. A stop-limit may remain unfilled. A circuit-locked session with no evidenced sale opportunity must retain exposure. A price at a band alone does not tell us our queue position; use conservative/no-fill or uncertainty bounds and state that assumption.

Daily OHLC cannot reliably order a breakout, stop and target inside one candle. With resting exposure and both stop/target touched, a stop-first scenario is a conservative assumption, not a recovered fact. With an intrabar entry and both sides touched, even eligibility of the later stop may be ambiguous. Use finer data, report defensible bounds, or mark unknown; do not apply a universal rule that silently invents entry chronology. Bar volume is also not proof of fillable quantity at our price.

Estimate costs from effective-dated schedules and the actual simulated order/trade/holding path: side-dependent statutory/exchange charges, brokerage, GST and applicable delivery/DP costs, with fixed charges allocated at their true unit. Treat income tax separately from strategy execution P&L; it depends on account circumstances. Add spread, adverse slippage and market impact without double-counting the same friction. No repository's fixed cost multiplier is certified here.

Capacity needs a lagged-liquidity sizing rule, time-of-day participation limits where supported, partial-fill/cancel behavior, and higher friction stress. Current-day total volume is unavailable at a morning order. Pending orders and adds across stocks compete for the same capital. Disclose whether cash is assumed immediately reusable or restricted by a qualified historical settlement/product policy.

**Fictional example:** a completed close confirms a breakout at ₹111 above a previously defined ₹110 base high. The next eligible open is ₹112; maximum fill is ₹112.50 and the pre-existing stop is ₹103.90. Before costs, initial risk is ₹8.10/share. An open at ₹113 exceeds the entry bound and is skipped. If a filled position later gaps to ₹99 and can actually sell there, the loss is ₹13/share, approximately `-1.605R` before costs. If no sale is possible, the model carries exposure instead of booking a fictional ₹99 exit. These are mechanics examples, not measured trades.

## Management comparisons

First compare entry/initial-stop definitions while holding one exit package fixed. Then compare a small number of complete management packages on the same eligible events. Proposed packages include a structural trail, a completed-close moving-average exit, and a predefined partial-profit plus trail package. Each requires exact precedence, time, quantity rounding and activation rules. A moving-average name alone is not a complete exit policy.

Do not choose an exit package after observing a trade's later path. If an adaptive context switch is studied, its allowed inputs and switching grammar must be frozen and causally replayed. Track gross P&L, costs, giveback from the path's attainable mark, fresh capital at risk, and turnover separately. Portfolio peak must be calculated at common timestamps, not by adding each stock's maximum at different times.

Adds and retries come after the no-add baseline. Record every tranche/order and the original event. Preserve the initial-tranche risk denominator and a separate precommitted event risk budget; do not reset R after a profitable stop change or hide initial losses when re-entering. Re-evaluate portfolio gap stress and concentration even if the nominal stop has reached cost.

## What does “worked” mean?

Preregister the primary endpoint and use descriptive secondary outcomes without changing the pass rule after results appear.

| Measure | Definition / interpretation |
|---|---|
| Observed net winner | Filled exposure has positive realized P&L after execution charges/friction; threshold and breakeven convention declared |
| Attempt R | Attempt net P&L divided by its **fixed initial** gross structural risk; report the definition and capital separately |
| Event result | Net cash P&L across all attempts and adds for one catalyst; event R uses the separately declared fixed event budget |
| Expectancy | Mean net R or net return across the declared filled-event population, with uncertainty and dependence treatment |
| Opportunity | Later MFE/MAE at fixed horizons; not substituted for achieved profit |
| Implementation quality | Fill/partial/block rates, gap loss tails, friction, concentration, drawdown, time underwater and deployable capacity |
| Funnel/coverage | Total events → eligibility → structure → trigger → execution → observed/censored outcome, with every excluded/unknown reason |

The SQL prototype stores event net cash P&L and an explicitly supplied fixed initial-risk sum, exposing a clearly named `net_r_on_initial_risk_sum`. It does **not** claim that this aggregate is an event-budget R or a capital return. The full replay must keep tranche/attempt and event-budget ledgers separately.

For every conditional table show counts of all members, setups, triggers, fills, observed outcomes and missing/censored outcomes, not only a conditional win rate. Report median and tails as well as mean; a few large winners can dominate. Unknown or open positions cannot become zero-P&L wins/losses. A final mark is distinct from a realized sale.

## Questions to test, not answers to assume

| ID | Hypothesis / feature | Required comparison and failure mode |
|---|---|---|
| H01 | Strong initial reaction helps later continuation | Continuous reaction versus quiet/no-gap events; may instead leave excessive extension or reversal risk |
| H02 | Strong comparable earnings improve selection | Price-only versus earnings-quality filters on the same event population; restatement/exceptional-item leakage is a risk |
| H03 | RVOL adds information beyond return/liquidity | Fixed prior-session/time-of-day baseline; isolated spikes may be news exhaustion |
| H04 | Shorter/tighter bases improve net R | Base length/depth/ATR/extension bins; overly tight stops may increase churn and gap slippage |
| H05 | Earlier delayed entry differs from later entry | Next-session, short-delay and longer-delay buckets fixed before results; event ages must not be defined from future success |
| H06 | Market/sector trend improves outcomes | Lagged regimes and sector context; one bull-market sample may not generalize |
| H07 | Liquidity/band headroom determine implementability | Net returns and blocked/partial rates across lagged turnover/capacity buckets; raw chart gains may disappear |
| H08 | Entry confirmation trades fill price against false breaks | Matched events, frozen close-next-open versus qualified intraday-trigger profiles; execution data requirements differ |
| H09 | Stop/trail packages change tails and capture | Fixed entry population, preregistered complete packages; wider stop changes size and capital use |
| H10 | Adds/retries improve event-level outcomes | No-add/one-attempt baseline versus bounded packages; include extra capital, earlier losses and correlated drawdown |

Start with a small registered subset rather than the Cartesian product of every parameter. Feature bins and cutoffs are hypotheses, not practitioner-validated thresholds. Mark newly noticed post-result subgroups as exploratory and test them only on later independent data.

## Holdouts, repeated trials and statistical reporting

Split chronologically using a coverage-qualified calendar, before examining outcome differences. Propose discovery/training, rolling validation, and one final untouched contiguous holdout; choose dates and sufficient follow-up only after data coverage is known. A random trade split can leak the same issuer/event and market episode into both sides.

All attempts/tranches from an event stay together. Purge or move overlapping labeled intervals at fold boundaries and embargo around them using the maximum required feature/holding horizon. A holdout event needs historical warm-up, but training and parameter fitting cannot consume that event's future outcome. A test of generalization to unseen issuers is a useful separate secondary split; ordinary time splits do not automatically establish it.

Every tested rule/filter/exit combination, failed run and manual change counts in the trial ledger. Freeze data releases, code, objective, folds and simulator before searching. Bound the trial budget. Repeatedly observing the same validation score makes it development data; the final holdout remains inaccessible to the optimizer and is revealed once for the frozen selected profile. If that result informs a revision, it is no longer an untouched test and new evidence is required.

Report the effect against preregistered controls, fold/year/regime/issuer distributions, cost/capacity stress and parameter neighborhoods. Use uncertainty estimates appropriate to clustered events and common market dates, such as a documented block/cluster bootstrap; an IID trade bootstrap can understate uncertainty. Sparse subgroups, wide intervals and instability should be reported as inconclusive. There is no universal “30 trades proves the edge” threshold. Choose sample size/precision goals from the expected effect and dependence before making claims.

A possible promotion criterion is positive validation expectancy with sufficient preregistered precision, acceptable tail/drawdown/capacity measures, stability across declared folds, survival under adverse cost/fill cases, and agreement between engines. **Numerical pass limits are open research decisions, not an account mandate.** A final failure is recorded, not optimized away. Even passing historical tests requires independent forward shadow evidence before considering real execution.

## Conformance before parameter search

The reference replay needs adversarial cases, with expected decision/fill/accounting traces rather than return screenshots:

| Cases | Required behavior |
|---|---|
| After-close/date-only/corrected earnings | Correct eligibility time; original decision cannot use a later revision |
| Intraday event and later high | No attribution of a pre-event high to a post-event signal |
| Future-confirmed pivot or developing higher-timeframe indicator | Reject unavailable features |
| Close signal, next-session open, entry above bound | Later order activation; skip or resize only under frozen rules |
| Gap-through stop, locked lower band, halt or missing bar | Worse-than-stop loss or carried/unknown exposure, no fictitious guarantee |
| Trigger and stop/target inside one bar | Finer chronology or declared ambiguity/bounds |
| Partial fill, cancel, retry, duplicate input | Exact remaining quantity, no double position/cash/cost application |
| New trail formed on current close | Earlier price path unchanged; later monotone protection only |
| Split/dividend/demerger/rename/delisting | Correct identity, shares/cash/entitlements, price basis and data-gap treatment |
| Two simultaneous signals or add beyond cash | Deterministic rank/reservation; blocked reason retained |
| Multiple attempts and final open position | Event losses retained, initial R fixed, final mark distinct from a realizable exit |
| Historical fee/session/tick change | Effective-date lookup, not today's default applied backward |
| Dataset revision or changed cache | Old run reproducible; successor release gets a new manifest/run |
| Many parameter trials and final holdout | All trials recorded; unavailable final results never shown to search |

Only a subset of storage/causality constraints is implemented in the [offline design checks](tools/check_research_design.py). These simulator cases remain future obligations. Before using a faster engine for results, compare per-order/per-fill traces on the supported subset and explain every divergence, including rounding and missing-data behavior.
