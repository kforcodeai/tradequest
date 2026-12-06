# Full version: the same researcher with broader evidence

Updated 10 November 2026. Build outward from the [POC](../poc/README.md) when actual research needs justify it. The core remains: execute existing rules, investigate outcomes, register a change, backtest again and retain a complete running record. [Shared loop/logs](../08-research-loop-and-logs.md) apply unchanged.

The full version broadens the claims we can support: historical population coverage, more event/feature families, shared-cash portfolio results, capacity/execution uncertainty, controlled validation, independent release decisions and forward observation. It remains a modular application; thirteen logical responsibilities do not require thirteen services or thirteen agents.

**Core acceptance is identical to the POC:** first reproduce the existing rules, report where every rule worked/failed/was unknown, investigate deeper patterns, register a specific rule change, backtest it, compare the effect and log everything. Demonstrate that cycle before adding scale. The full version grows evidence and useful capabilities around a working researcher; it does not start by implementing all platform components.

## What grows beyond the POC

| Need observed in research | Full capability | Build trigger |
|---|---|---|
| Incomplete source/history coverage limits answers | Historical identities/actions/revisions and complete cohort reconciliation | Needed to support the declared population and decision clocks |
| Independent episodes compete for capital | Funded multi-position ledger, settlement, risk/correlation and ranking | Needed before claiming investable portfolio results |
| A question requires richer evidence | Qualified intraday, volume, breadth, sector, fundamentals or expectations | Named hypothesis plus verified data availability; retain deferred dimensions |
| Several jobs/users contend for state | Central control DB, leases and worker isolation | Measured concurrency/control requirements; SQLite is retained until replacement is justified |
| Candidate deserves a fresh release claim | Independent evaluator and consumed-holdout receipts | Frozen candidate with clean exposure lineage and sufficient support |
| Prospective validity needs observation | Original receipt capture, frozen-policy shadow and monitoring | Capture originals early; score a forward policy only after it is frozen |
| Review/report generation consumes researcher time | Scoped atlas/console, automated reports and APIs | Measured workflow need; never a prerequisite to independent evaluation |
| A meaningful queue exceeds serial throughput | Parallel workers or bounded additional agents | Demonstrated throughput benefit after reproducibility and permissions qualify |

## Implementation order

1. **Run the shared researcher core:** reproduce immutable V0, inspect all existing cases, test one registered change and append the complete log using the simple POC implementation. Preserve its exposed/development-only evidence limits. Then expand the declared population through scoped source qualification and early access boundaries.
2. **Correctness:** causal features, explicit entry/fill/stop semantics, funded accounting, costs and uncertainty; reproduce the unoptimized baseline.
3. **Research:** serial registered hypotheses, case/failure analysis, bounded learning and complete journal; agents cannot change the numerical truth source.
4. **Independent evidence:** freeze a candidate, evaluate once on genuinely protected evidence, retain failure/inconclusive verdicts and observe forward behavior.
5. **Scale where needed:** richer research dimensions, adapters, conditional policies, shared control infrastructure, UI and parallel throughput.

The [24-item full backlog](../backlog.json) now lets local source feasibility and cohort qualification precede central database setup. Release evaluation no longer depends on building the console, an automatic allocator or an unused regime policy. The [delivery plan](../06-delivery-and-acceptance.md) gives acceptance/dependencies.

## Reuse the detailed blueprint selectively

- [Architecture/contracts](../03-architecture-and-contracts.md): logical responsibilities, typed evidence and simulation/evaluation boundaries.
- [Research protocol](../04-research-and-learning.md): mechanisms, budgets, uncertainty, exposure and promotion.
- [Repository/stack decisions](../05-repository-and-stack-decisions.md): reusable code and qualified optional dependencies.
- [Operations/console](../07-operations-and-research-console.md): later operational capabilities and scoped views.
- [Research catalogue](../02-research-dimensions.md): 48 questions to investigate over time, never a simultaneous mandatory search.

PostgreSQL, DuckDB and Parquet remain candidate target tools with specified responsibilities. Adopt each when workload or control needs require it. Keep CLI and serial execution useful throughout the full version. Add final-data isolation when creating the boundary, before exposing research agents to that evidence—not after the optimizer has already inspected it.

## Upgrade without erasing research history

Import POC rule versions, source hashes, run manifests, complete cases, hypotheses, negative findings, guardrails, trial counts and exposures. Preserve the old profile and run identities. Reconcile outputs under both implementations before accepting any engine/storage migration. Changes in accounting/fills/data require both baseline and challenger to rerun; they are implementation corrections rather than newly discovered setup edge.

POC data does not become unseen because it moves to another database. Prior validation peeks and consumed evidence remain consumed. Existing outcome-selected cases remain exposed regression evidence. Any final champion claim needs the full evidence gates, while live trading remains outside this research release.

All full-system work items remain planned. The prior 61–100 engineer-day estimate is a broad full-scope planning estimate, not a prerequisite to learning from the POC; re-estimate after the evidence/correctness milestone identifies actual data and implementation costs.
