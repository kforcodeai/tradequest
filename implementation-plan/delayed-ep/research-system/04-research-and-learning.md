# Research, exploration and learning protocol

Both versions implement the [shared researcher loop and logging protocol](08-research-loop-and-logs.md). This document supplies the broader full-system protocol; the [POC policy](poc/policy.json) uses smaller serial campaign bounds.

The platform is a sequential research process, not an optimizer asked to keep searching until a chart looks profitable. It must preserve negative evidence, distinguish hypothesis generation from confirmation, and stop with an inconclusive or unsupported finding when appropriate.

## Objective and evidence ladder

The primary goal is robust net economics with defensible consistency. Win rate matters alongside net expectancy, payoff ratio, drawdown/duration, loss tails, turnover, capacity and opportunity coverage. Choose numerical risk and minimum economically useful effects in a campaign charter before testing. These are research constraints, not inferred actual account authorization.

For a completed filled event episode, net win means net P&L above zero after all modeled charges. Report breakevens separately. Show completed, open/censored and unknown counts; do not remove incomplete exposure invisibly. Report trade/attempt, event and portfolio denominators side by side. A strategy with more retries must not inflate its apparent opportunity count.

Keep six evidence levels: design, integrity-qualified, development-tested, selection-validated, final-evaluated and forward-shadowed. Each promotion cites exact artifacts and remaining limits. “Passed schema checks” is never equivalent to “profitable.” A final-evaluated strategy can still be too uncertain or commercially infeasible to use.

## Freeze the baseline before the search

First reproduce the already executable daily pilot V0 unchanged and preserve its development-only limits. The steps below complete a separately named source-informed mental-model profile when that broader study is undertaken; unresolved fields in that draft do not block exact reproduction of the existing pilot. Both versions demonstrate the simple researcher cycle before expanding the platform.

1. Reconcile the source-informed FT model with the illustrated thread, source lessons and current profile gaps. Resolve assumptions explicitly; retain PB/FR/DR as separate variants.
2. Write the complete baseline grammar, portfolio/cost assumptions, comparison policies and blind setup rubric. Compile it; unresolved mechanical fields prevent strategy replay.
3. Freeze the population and a data-release manifest. Use the existing pilot for development/regression only; build a broader independently sampled cohort.
4. Freeze the campaign charter: primary metrics/contrasts, guardrails, support requirements, split protocol, search space, budget and stopping rules.
5. Run integrity checks and an untouched baseline report before letting a proposer inspect outcome diagnoses. Preserve that report even if the baseline loses money.

The baseline is not a claim that our current mental model is correct. It is an accountable starting point whose identity survives subsequent changes.

## A registered hypothesis

Each hypothesis must include: dimension/mechanism, population, null and alternative, comparator, primary outcome, minimum useful effect, guardrails, precise rule/feature change, required data, decision clock, confounders, falsifier, expected cost, permitted analyses and parent findings. Record the preregistration time before computing the comparison.

For example, “higher volume helps” is incomplete. A testable proposal names whether volume is initial-response, base or pre-entry breakout volume; the causal denominator; the eligible family; the threshold search allowed on training data; a frozen comparator; and how missed opportunities and net costs count. A daily final-volume filter cannot support an intraday fill earlier that day.

Every RD dimension has an initial proposed RH in [the registry](dimensions.json). Integrity hypotheses evaluate data correctness, execution hypotheses evaluate feasibility, and inference/operations hypotheses evaluate the research process. They do not all predict alpha. A release may enforce an integrity invariant even if violating it makes the backtest more profitable.

## Controlled iteration

Each round follows the same sequence:

1. **Diagnose development evidence.** Inspect the full funnel, failure taxonomy, missed opportunities, tails and support. Separate identification errors from valid setups with failed trades, poor fills, inappropriate size and wrong exits.
2. **Propose competing explanations.** For each pattern, name alternatives: market beta, liquidity, sector concentration, stale evidence, duplicate events, or changed exposure. Keep an explicit “could be noise” explanation.
3. **Register and prioritize.** A maximum of three active hypotheses; choose by economic plausibility, importance, current uncertainty, information value, available independent evidence, data/implementation/compute cost and redundancy with previous studies. Log the rationale before outcomes. Any scoring weights are research-queue choices, not trading alpha.
4. **Make a minimal challenger.** Change one component where possible. Use a small preregistered factorial design only when a mechanism requires an interaction, such as entry/stop or regime/management. Each full tested configuration consumes budget.
5. **Run qualified replay.** Same source release, comparable opportunities, causal features and funded assumptions. Structural differences in opportunity coverage stay visible.
6. **Measure and challenge.** Compare net effects, uncertainty, tails, capacity, no-trade costs and complexity. Use ablations and negative controls. Check whether results depend on one issuer, one year or one large winner.
7. **Record a verdict.** Rejected, inconclusive, supported on development, or deferred for unavailable data. Supported means eligible for the next evidence stage, not proved true.
8. **Update memory and resume state.** Preserve all rule versions, hypotheses, failed trials, analyses, findings and budgets. Do not replace the baseline history with the latest winner.

An agent may ask new questions beyond the initial registry, but cannot expand its own allowed data, trial count or final evaluation access. A new dimension receives a new identity and explicit prerequisites.

## Explore and exploit without unbounded optimization

The full-version initial campaign default is ten rounds, at most three active hypotheses per round and **thirty distinct full TrialSpecs**. Allocate 21 slots to exploitation near credible development findings, six to different plausible mechanisms or neglected dimensions, and three to falsification/negative controls. This 70/20/10 split is a configurable engineering starting point, not an empirically optimal research policy. Forty-eight hypotheses do not have to fit in the first thirty trials.

Exploitation includes neighboring stop/entry choices, ablations and replication in another development window. Exploration includes alternative catalyst types, formation grammar, granularity or context mechanisms. Falsification includes matched non-EP price/volume setups, timing/placebo tests and deliberately removed catalyst information. A shuffled or synthetic control tests a failure mechanism; it is not authentic historical trading evidence.

Every complete combination of rules, code, data, features, engine, fill/cost, capital, split and seed has a unique TrialSpec. Failed/canceled started trials remain charged. Identical cached requests do not consume another slot but log information access. Repairs that change code/input hashes are new trials. Integrity fixtures do not use alpha-search slots unless their outcome data influence strategy selection; compute and access are always logged. Humans and external notebooks cannot create an uncounted parallel search. The first baseline replay consumes an exploitation slot; importing the cached pilot does not. One TrialSpec may name a fixed, preregistered multi-fold plan with logged child runs, but new parameter choices or changed fold plans require reservations. Distinct cost/fill/risk sensitivity reruns also consume slots. Prespecified summaries of an unchanged ledger log analysis exposure; they cannot conceal a free parameter search.

Do not treat correlated historical configurations as independent rewards in a simple bandit algorithm. Prefer a small mechanism-driven queue first. An optional optimizer may propose bounded parameters inside training folds; it does not design the financial validity rules. Optuna documents reproducibility limits in parallel optimization and cautions against parallel SQLite storage, which supports using our client/server control backend and recording exact proposals. [Optuna FAQ](https://optuna.readthedocs.io/en/stable/faq.html).

Stop when the budget/time limit is reached, data integrity fails, no admissible informative hypotheses remain, or a preregistered futility criterion is met. Do not stop solely at the first attractive result and call it independent validation. Any campaign extension is explicit, retains the complete prior search history and does not create a new unseen holdout.

## Chronological evaluation and exposure accounting

Use nested chronological development windows. Inner windows select rules; later outer windows evaluate the selection procedure using only prior information. Reserve a separate final segment before final candidate selection. Exact date boundaries follow the licensed population/history qualification; inventing date spans now would imply coverage we do not have.

Purge overlapping event/position/label intervals at boundaries and define an embargo from the actual information/holding horizon and dependence structure, not an arbitrary universal number. Group repeat disclosures, issuer episodes and shared catalysts. Report issuer-disjoint and time-disjoint challenges where the population supports them. A fixed purge length cannot solve unknown variable-horizon overlap; the split builder must reason about episode intervals.

Keep an exposure registry for model metrics, raw outcomes, chart views, subgroup tables, code experiments and external results. Repeatedly seeing a selection-validation window makes it part of the adaptive research process. Outer-window results may diagnose that process, but once fed into new choices they are no longer clean evidence for the revised final candidate. Retain the ultimate protected segment or collect new forward observations.

Freeze one candidate bundle and its complete evaluation request before RC11 reveals final results. Count failure, sparse data and inconclusive verdicts as consumed final evidence. Post-final modifications start a new development lineage and require new untouched evidence for a fresh final claim. Do not repeatedly select the best policy on the final period or reveal diagnostic subgroups until the release verdict is recorded.

If any research actor has already seen the proposed final cases, mark them exposed. When real access isolation is infeasible, qualify the evidence accordingly and rely on genuinely new future data rather than pretending the protocol secured a hidden past.

## Metrics, uncertainty and controls

Measure four distinct questions:

| Question | Measurements and comparator |
|---|---|
| Does it recognize the intended setup? | Blind-label precision/recall, disagreement and coverage against a preregistered semantic rubric; label truth is not future P&L |
| Does an event predict a useful response? | Event-study distributions and matched controls at fixed horizons, including non-setups; association is not tradable return |
| Is the policy economically useful? | Net event expectancy/win rate/payoff and funded portfolio return, risk, cash use, tails, capacity, coverage and sensitivity |
| Does the research process generalize? | Nested chronological performance, selection instability, full search/exposure count, independent final and forward results |

Use block/cluster uncertainty that respects repeated issuers/events and time dependence. Show effective support, intervals and sensitivity to clustering. Report resampling assumptions; a naive independent trade bootstrap can materially overstate confidence. Use effect sizes and economically useful bounds, not only p-values. Register primary contrasts and account for the full family of explored variants; additional subgroup discoveries are exploratory hypotheses for future evidence.

Stress fees/slippage, adverse gap loss, participation, missing events, delayed receipts, alternative reasonable bar sequencing, revised data, and removal of the largest contributors. Compare cash, exposure-matched market participation, a simple price/volume breakout, and event-only/no-confirmation variants. Compare policies on a shared opportunity universe as well as on their different funded portfolios; a filter changes population and cash availability, so conditional win-rate comparisons alone are insufficient.

No arbitrary minimum of ten or fifteen trades proves robustness. Support thresholds depend on the minimum useful effect, dependence, tails, turnover and breadth of the intended claim. Sparse regimes get wide uncertainty or an inconclusive label. A setup may be supported only for a limited liquidity range or event type.

## Regime adaptation and no-trade rules

Market state is an input observed with lag, not a label derived from the future path. Start with a few interpretable index/breadth/sector/volatility states; boundaries are fit on development only. A conditional policy contains the state estimator, eligibility, child entry/management rules, transitions and fallbacks. Freeze and evaluate that entire policy, including switch costs and complexity.

Keep skip reasons separate: not a semantic setup, missing/late evidence, market abstention, risk/cash block, untriggered order and unfillable/uncertain execution. For a market skip, report the frozen baseline's counterfactual opportunity outcome when observable: avoided loss, missed winner and unresolved. Those hypothetical outcomes are not actual portfolio returns.

A robust system can say “unsupported state: do not trade.” It cannot define that state retrospectively to exclude its losses. Require meaningful coverage and compare benefits with the cost of sitting out profitable periods.

## Champion/challenger release and decay

Promotion requires data/engine integrity, complete trial/exposure lineage, preregistered economic and risk constraints, stability/support, capacity/cost feasibility and the appropriate evaluation level. Choose among defensible candidates on a Pareto frontier; do not hide an unacceptable tail loss inside a high weighted score. Retain the simplest competitive rule package where improvements are uncertain.

The champion bundle includes exact code/rules/data lineage, supported population/state, known weaknesses, monitoring thresholds and rollback criteria. It authorizes forward shadow only in this release. Forward monitoring watches freshness, missingness, feature distributions, decision/fill parity and realized support/performance with uncertainty. Performance alarms trigger review under a frozen monitoring rule; repeated daily retuning on the same shadow sample contaminates it. A changed rule starts a new challenger lineage.

The system's durable output is not just a final rule. It is a map of **which claims survived which tests, which failed, what remains unknown, and what evidence should be collected next**.
