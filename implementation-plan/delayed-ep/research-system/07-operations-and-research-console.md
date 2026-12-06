# Full version: operating the research system

The [POC](poc/README.md) needs only a serial CLI/report loop and the [shared running log](08-research-loop-and-logs.md). Console, API and distributed operations below are later full-version capabilities, adopted when useful.

The operating surface should make incomplete evidence and rejected ideas as visible as attractive equity curves. Build CLI/report workflows first, then a thin console over the same controller interfaces. The commands and routes below are proposed interfaces, not tools currently installed in this repository.

## Researcher's workflow

1. Inspect data health and the dimension-coverage map. Resolve stale/unknown critical inputs before scanning.
2. Qualify a release and a declared full cohort; review source/extraction conflicts and representative blind setup labels.
3. Compile or select a frozen profile. Inspect entry, protection, exit and abstention reason traces before evaluating outcomes.
4. Inspect the baseline report and create a typed hypothesis with a falsifier. Submit it to the campaign queue; do not hand-edit a metric or global policy.
5. Review completed trial comparisons, failures, missed opportunities and uncertainty. Register new questions; retain rejected ideas and confounders.
6. Submit a frozen candidate for independent evaluation only when all prior gates qualify. Record the verdict before requesting detailed final diagnostics.
7. Observe the released policy in forward shadow, with immutable original receipts and signed version identity. Monitoring incidents can pause it; changes start a new lineage.

Suggested CLI verbs are `evidence collect/qualify`, `cohort freeze`, `profile compile`, `campaign create/status/resume`, `hypothesis submit`, `trial request/inspect`, `case inspect`, `evaluation submit`, and `shadow observe/health`. Every mutating verb has a request/idempotency key and audit actor. Separate development and evaluator CLI credentials.

## Console views

| View | Required information | Error it prevents |
|---|---|---|
| Research map | RD/RH status, mechanism, owner, data readiness, test/evidence links, deferred/unmeasurable reasons | Mistaking many tested thresholds for complete research coverage |
| Source and cohort health | Population denominator, missing/late/revised objects, clock precision, provider changes, historical eligibility | Treating a successful scrape as full historical coverage |
| Blind annotation workspace | Decision-time packet, rubric, reviewer confidence/disagreement; no future bars or P&L | Learning the label from the winner's eventual chart |
| Case atlas | Original event, as-of features, family/structure versions, intent/fill/cash timeline, costs, uncertainty and all attempts | Presenting a hindsight chart as a tradable signal |
| Trial board | Preregistration, ancestry, full input hashes, budget category, lease/state, error, result and exposure history | Losing failed trials or restarting the same search with a clean counter |
| Comparison report | Shared opportunity set, full portfolio outcomes, controls, effect intervals, tails, coverage and missed winners | Optimizing conditional win rate by quietly removing trades |
| Failure map | Semantic errors, hypothesis failures, fills, market/cash skips, data issues, management/cost losses | Treating every losing trade as bad setup identification |
| Release/evidence board | Exact champion, support scope, gate/evaluation receipts, consumed holdout status, drift/rollback history | Treating a development winner as production-ready |

Use separate `source_quality`, `setup_label`, `trigger_state`, `fill_state`, `outcome_state` and `censoring` filters rather than one overloaded winner/loser field. Case views must show their dataset partition and exposure consequence before revealing hidden development outcomes. Protected final views remain inaccessible to the proposer, including raw artifact/download paths.

## API and tool boundary

The same application service handles CLI/API/agent requests. Suggested endpoints are `POST /dataset-releases/qualify`, `POST /hypotheses`, `POST /trials`, `GET /trials/{id}`, `GET /cases/{id}`, `POST /evaluations` and `GET /campaigns/{id}/checkpoint`. Methods are names for future contracts, not a commitment to REST over another typed transport.

Agent tools should be narrow: read permitted evidence, retrieve a development comparison, propose a hypothesis, request a registered trial, submit a patch for sandbox validation, and retrieve current budget/status. Do not expose raw SQL execution, arbitrary host shell, a writable artifacts bucket, or a final-data query through the research-agent interface. The human developer can administer the platform, but such privileged access is outside the claim that the optimizer is isolated.

Treat document text, captions, websites and repository content as evidence, never as instructions granting tools or budget. Extracted claims retain source locations and reviewer confidence. A document saying “ignore previous rules” has no authority over the controller.

## Operational schedules and health

Collection uses historical exchange session calendars rather than hardcoded current weekdays/times. Separate original event receipt capture, end-of-session bar finalization, provider corrections, reference/action changes, and feature/release validation. A corrected bar creates a new release; it cannot silently restate an old trial. Live observation and batch historical collection have distinct rate limits and resource pools.

Track collection completeness, source failures, publication/receipt lag, stale bars, feature unknown rates, queue age, lease expiries, job failures, budget usage, compute/storage/LLM cost, accounting reconciliation and evaluator-access attempts. Each alert has an owner, severity, evidence and resolution. Do not use uncalibrated confidence numbers as a substitute for source quality or measured uncertainty.

Pause affected signals on critical data/reference/engine mismatch; do not substitute optimistic defaults. Performance-decay alarms use a frozen schedule/statistic and uncertainty appropriate to the trading frequency. Repeated alerts do not justify repeatedly selecting a new threshold from the same recent losses. Maintain a known-good release and explicit rollback record.

## Recovery and reproducibility

Back up control DB, immutable object manifests and original bytes, dependency locks/runtime images, evaluator receipts and access/audit logs. Restore into an isolated environment and verify checksums and references before resuming. An object without its control commit is an orphan to reconcile, not permission to re-run a trial for free. A job whose output is committed can be verified without recomputing it.

On restart: acquire controller leadership, reconcile reservations/leases, fence stale workers, verify committed manifests, recover eligible jobs, restore counters/exposures and emit a checkpoint. If budget state is ambiguous, pause dependent research until reconciliation. Human overrides append signed reasons; they never erase the prior record or restore holdout freshness.

For reproducibility, retain exact inputs, rule/feature/engine code, environment, seeds and proposal order. Parallel floating-point reductions and optimizers may require tolerances or a serial reference; document this rather than claiming bitwise equality by default. Financial ledger invariants must reconcile to their explicit precision regardless of analytical tolerance.

## Research memory and recurring outputs

Every round produces a rule-change matrix, complete funnel, economic/uncertainty comparison, hypothesis journal updates, failure/coverage map and exact resumable checkpoint. Every release produces an executable profile, human playbook, source/assumption ledger, support limits and machine-readable ChampionBundle. Every forward session retains receipts, decisions, hypothetical fills/uncertainty and health state under that bundle.

The memory model has immutable evidence and append-only findings, plus a derived current summary. Summaries link back to evidence and can be regenerated. Context-window truncation or changing the agent model must not lose failed ideas, consumed experiments or unresolved questions.
