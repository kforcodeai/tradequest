# Shared researcher loop, failure analysis and running logs

Updated 10 November 2026. Both the [POC](poc/README.md) and [full system](full/README.md) follow this protocol. The POC implements it with a serial runner and local files; the full version adds scale, funded replay and protected release evaluation as needed. Research honesty is shared; infrastructure differs.

**Mandatory core for both versions:** simplicity first; execute the existing rules before tuning them; backtest where they worked and failed; investigate deeper patterns; register a precise rule improvement; backtest again; compare honestly; keep a running log of everything. Every full-version capability must support this loop. Infrastructure, dashboards and agent counts are not substitutes for demonstrating it.

## Baseline first, then investigate

Preserve the original rules as V0, together with the source-to-rule crosswalk, engine/data/cost assumptions and every unresolved interpretation. Execute V0 before changing it. Report every opportunity in the declared population: no setup, candidate, watch, reject, expired, triggered, blocked, filled, censored and data unavailable. Labels and stages are separate axes, not one overloaded status.

Ask three separate questions:

| Layer | Research question | Useful measurements |
|---|---|---|
| Discovery/identification | Did we identify our intended event/setup early enough? | Event/semantic evidence, blind agreement, false positives/negatives where independently labeled, timing, population coverage and unknowns |
| Selection and entry | Which recognized opportunities warranted an entry, and when? | Confirmation attrition, bounded price/latency, triggered/filled/blocked counts, extension, opportunity coverage and missed opportunities |
| Management | Did sizing, protection, trails, adds and exits improve outcomes? | Net episode results, initial/shared risk, loss tails, costs, giveback/capture and funded portfolio effects where implemented |

Change one layer while freezing others, unless a preregistered hypothesis specifically concerns an interaction. Then test the whole package. A higher trade win rate may reflect a different population or exit package rather than better discovery. Blind setup labels measure fidelity to a rubric; future profitability does not define semantic truth.

## Rule-by-rule effectiveness report

For every rule version, report its purpose and layer, as-of predicate, eligible population, evaluated/pass/fail/unknown counts, case IDs, subsequent observed outcomes, and comparison evidence. Keep rules that block entries visible alongside rules that manage positions. A failed gate that prevented a trade has no actual trade P&L; a separately replayed comparator can supply a labeled hypothetical outcome when knowable.

The report distinguishes three questions: did code implement the rule correctly, what outcomes were associated with passing/failing it, and did adding/removing/changing it improve a registered policy comparison? A conditional success count alone does not establish the rule's value. Changes in entry population, risk, costs and cash use must remain visible.

Inspect sequences as well as buckets: initial response, formation, confirmation, entry, early progress/failure, trail updates and exit. Test whether an observed difference persists across permitted development periods and comparable cases. Investigate interactions only when a plausible mechanism warrants a named test; do not generate a Cartesian product of every feature/threshold. Missing context is a data question, not permission to invent a pattern.

## A repeatable round

1. **Observe:** read the baseline/incumbent report, all stage counts, cases and sequences; identify an unresolved pattern.
2. **Explain cautiously:** write an observed fact, association, at least one competing mechanism and an explicit noise/data-error possibility.
3. **Register:** state the mechanism, changed rule, population, primary contrast, useful effect, economic/loss/coverage margins, confounders and falsifier before replay.
4. **Change:** freeze a new profile with parent and full semantic diff. Never overwrite V0 or the last incumbent.
5. **Replay:** same population, observations, engine and execution assumptions. If a bug/data correction changes those, replay both sides and retain earlier artifacts as superseded evidence.
6. **Compare:** inspect metrics, uncertainty, case transitions, skipped winners, avoided losses and sensitivity. Attribute only what the registered contrast supports.
7. **Decide:** reject, inconclusive, defer, invalid run, or provisionally retain. Protected/final promotion is a separate full-system step.
8. **Remember:** append findings, failed ideas, exposures, budget, artifacts and next action. Restart from the checkpoint rather than relying on chat memory.

There is no requirement that each round improve performance. A sharper falsifier, discovered data defect or rejected attractive rule can be the useful result.

## Failure taxonomy

Use multiple tags when appropriate. A tag describes evidence; it does not prove a cause. Retain `UNRESOLVED` where the sequence supports no reliable explanation.

| Tag | What to record | Avoid concluding |
|---|---|---|
| `EVENT_EVIDENCE` | Wrong issuer, recycled disclosure, immaterial/unverified facts or availability conflict | A large subsequent move authenticates the catalyst |
| `IDENTIFICATION` | Mechanical predicate versus outcome-blind rubric; ambiguity/disagreement | Every loser was never a proper setup |
| `FORMATION` | Base depth/age, acceptance, contraction and prior supply as observed then | A future swing point was known at entry |
| `CONFIRMATION` | Missing/weak/late confirmation and alternatives available at that clock | More confirmation always improves decisions |
| `ENTRY_LOCATION` | Extension, gap, delay, price bound, missed entry or cancellation | The best later-visible price was attainable |
| `EXECUTION_DATA` | Spread/path/queue uncertainty, partial fills, bands, stale/missing inputs | A daily high/low proves an executable fill |
| `INITIAL_RISK` | Structural invalidation, quantity, stop distance, adverse gap and capacity | A stop-out proves the stop should be wider |
| `MANAGEMENT` | Trail/exit/partial/add sequence, giveback and early truncation | The hindsight best exit is a usable rule |
| `CONTEXT_PORTFOLIO` | Observable market/sector state, shared cash, correlated exposure and skips | Coincidence with a selloff establishes causality |
| `COST_MODEL` | Gross versus net difference, sensitivity and unqualified assumptions | Gross wins establish executable edge |
| `ENGINE_RESEARCH` | Leakage, revisions, duplicated cases, selection, missing trials or invalid comparison | An engine correction is a strategy improvement |
| `UNRESOLVED` | Insufficient evidence, competing explanations or plausible noise | The agent must always supply a confident story |

For each investigation store the case/run IDs, decision-time snapshot, subsequent time-ordered observations, tag(s), evidence references, confidence basis, competing explanations and proposed falsifier. The record separates **observed fact**, **descriptive association** and **untested causal hypothesis**. Do not use an LLM's narrative confidence as a calibrated trading probability.

## Counterfactual research

Begin with comparable cases within declared development data. Match on pre-decision event type, time, liquidity, family and other relevant covariates; report imbalance, missingness and small support. Compare successful versus failed cases without selecting matching variables from future outcomes. Exploratory subgroup differences become new hypotheses, not confirmation of the explanation that discovered them.

For “would rule X have helped?”, replay a specified alternative policy on the full common opportunity population. Include newly excluded winners, newly included losers, changed quantity/risk, costs and data unknowns. For stop research, recompute size under the same risk convention. For exit research, retain a causal exit clock and valid fill model. If entry or selection changes cash availability, a funded claim requires full portfolio replay; the POC can report limited episode counterfactuals with that boundary stated.

Log each data/code/profile/cost variant and every inspected subgroup. Repeated searches across the same cases are adaptive development. Held-out results used to revise the policy become exposed; later claims need genuinely new evidence. Replaying a different strategy cannot recover the one true cause of a historical failure.

## Minimal running record

Both versions preserve these records. Storage implementation can remain small:

| Record | Minimum content |
|---|---|
| Run manifest | Run/parent/hypothesis IDs; rules/engine/features/data/cohort/split/cost/capital hashes; seed; start/end/status; artifact checksums; known limits |
| Cases and decisions | Complete population IDs/statuses; pre-decision features/clocks; predicate/reason trace; orders/fills/costs/risk when supported; censoring; uncertainty; subsequent observation sequence |
| Hypothesis | What we observed; mechanism and alternatives; exact change; comparator; primary metric; useful effect; guardrails/margins; test/falsifier; registration time |
| Comparison | Baseline/incumbent/challenger IDs; changed-case table; funnel/denominators; net effects/support/uncertainty; loss/coverage/cost trade-offs; verdict and rationale |
| Journal | Chronological questions, experiments, failures, findings, superseded corrections and next action, with artifact links |
| Checkpoint | Current baseline/incumbent, complete run IDs, active hypothesis, counters, exposures, missing data and exact admissible next action |

An identical completed run can be reused; log the reuse and verify its hashes. Failed, invalid and inconclusive runs stay visible. Write corrections as new entries linked to the original. The journal is an explanatory index; immutable run artifacts are the numerical evidence. Derived summaries/checkpoints may be regenerated from the history.

## Success-rate decisions

Measure net positive completed episodes divided by all completed filled episodes, showing breakevens and open/unknown counts separately. Compare expectancy as the mean of each episode's net P&L divided by its frozen initial planned risk, plus net INR, payoff, worst losses and coverage. Adds have separate aggregate/incremental risk records; they cannot rewrite the original risk denominator.

Set economic/non-inferiority margins and support requirements before examining a challenger. A higher win rate with unacceptable expectancy, tail risk or lost coverage fails the declared objective. A small noisy difference is inconclusive. Research policy may choose a Pareto frontier rather than one arbitrary score. Never calculate funded returns or portfolio drawdown by summing independently financed episode returns.

## Minimal journal entry template

```text
Round / recorded-at / actor:
Population, evidence mode and availability limits:
Baseline / incumbent / hypothesis / challenger / run IDs:
Observed pattern and supporting cases:
Competing explanations and unknowns:
Preregistered rule diff, metric, useful effect and guardrails:
Outcome counts, costs, net effects, coverage and uncertainty:
Changed cases; missed winners; avoided losses; unresolved comparisons:
Verdict and falsifier result:
What we learned; what we cannot conclude:
Artifacts, errors, superseded entries and new exposures:
Budget remaining and exact next action:
```

This template is not a completed experiment. Do not insert invented metrics to make a log look populated.

## New source questions enter through this loop

The [15 November opening-EP review](../19-tradetm-opening-ep-execution.md) adds questions about finite attention, causal anchors, pre-event trend/holding fit, historical headroom, structural management and late-entry eligibility. They map to existing dimensions and are proposed/untested. Both versions first reproduce V0, then choose one question only when its data and precise rule qualify. Keep unavailable opening-minute evidence as deferred; do not infer those fills from daily bars or turn a selected replay into independent performance. Log the source, competing mechanisms, prerequisites, actual rule diff and all subsequent results. No new platform component is required merely to record these questions.
