# Delayed-EP case database and backtesting plan

Prepared 9 November 2026. **Build an event database with a case viewer and causal replay, including unsuccessful events. OpenAlgo can supply part of the candle-ingestion layer; none of the reviewed repositories supplies the complete delayed-EP research system.**

**Executed pilot:** [ten illustrated historical cases](05-pilot-casebook.md), a persistent [SQLite database](data/delayed_ep.sqlite), 44 retained earnings episodes, two data audits and 3,842 NSE raw daily bars in the latest release. Start with [running and inspecting the pilot](06-running-the-pilot.md). The examples are outcome-selected and use hypothetical fills/costs; they do not establish a trading edge.

**Two research-system versions:** [POC and full plans](../research-system/README.md) now govern expansion. The [POC](../research-system/poc/README.md) first reproduces this pilot and adds a simple researcher loop/log. The [full version](../research-system/full/README.md) adds broader evidence, funded replay, independent evaluation and operational capabilities when justified. Existing cases remain exposed development evidence.

**Agent research brief:** [copy-ready prompt for the define → backtest → diagnose → hypothesize → test loop](07-research-agent-prompt.md) remains a research-worker input. The system plan supplies enforceable data, budget and evaluation boundaries around that loop.

The purpose is to discover which *pre-entry* conditions predict useful *net, executable* outcomes in Indian equities. A gallery of stocks that subsequently rallied cannot answer that question. Every event in the declared research population must remain countable, including no setup, no trigger, blocked entry, loss, missing data and incomplete follow-up.

## Read in this order

| Document | What it answers |
|---|---|
| [Repository study](01-repository-review.md) | What was cloned; actual implementation strengths, defects, licenses and reuse decisions |
| [Data and database](02-data-and-database.md) | Indian sources, timestamps, universe, records, revisions, architecture and synchronization |
| [Backtesting and experiments](03-backtest-and-experiments.md) | Identification, entries, stops, trails, adds, exits, execution realism and criteria analysis |
| [Build sequence and decisions](04-build-and-decisions.md) | Work packages, feasibility, unresolved questions and acceptance gates |
| [SQL prototype](schema.sql) and [analysis queries](queries.sql) | A runnable metadata model and denominator-aware report examples |
| [Design checks](tools/check_research_design.py) | Offline source-integrity and adversarial schema checks using fictional records |
| [Populated pilot and illustrated cases](05-pilot-casebook.md) | Two winners, two losers, two non-triggers, two policy blocks and two actual data gaps |
| [Running the pilot](06-running-the-pilot.md) | Reproducible commands, read-only queries, exact assumptions and remaining limitations |
| [Research-agent prompt](07-research-agent-prompt.md) | Complete context and execution instructions for a controlled criteria-improvement loop |

The [clone manifest](../../../repositiories/manifest.json) pins all nine repositories. The [evidence register](evidence-register.json) pins reviewed code files. The [user's supplied list](sources/user-repositories-list.txt) is archived unchanged; seven official OpenAlgo pages are preserved with hashes in their [source manifest](sources/openalgo-docs/manifest.json).

## Recommendation

| Component | Initial choice | Reason |
|---|---|---|
| Strategy scope | Long, ordinary NSE cash equities; V04 post-reaction continuation | Matches the current [source-informed draft](../source-informed-profile.json); options require a different data/fill model |
| Research inputs | Authenticated earnings/event archive, historical security/universe reference, raw OHLCV, actions and session data | Price alone cannot authenticate an episodic catalyst or remove survivorship bias |
| Collector/cache | Optional OpenAlgo Historify and history adapter | Normalized broker history and a reusable local cache; broker coverage still needs qualification |
| Evidence storage | Immutable raw objects and versioned Parquet; SQLite metadata prototype, PostgreSQL when concurrent writers are needed | Preserve revisions and lineage independently of an operational cache |
| Analysis | DuckDB over frozen Parquet releases; explicit cohort/report SQL | Cheap columnar scans; denominators remain visible |
| Simulation | First a small, restricted event-driven reference replay; evaluate Backtrader as an adapter against the same conformance cases | Historical broker/session/capacity semantics matter more than engine popularity |
| Fast exploration | Optional VectorBT after causal timing checks and license review | Useful for feature studies and bounded sweeps; its standard signal API cannot represent every multi-action intrabar sequence |
| AI assistance | Proposed hypotheses, extraction assistance and experiment summaries | Every proposed rule is versioned; final holdout and order routes remain inaccessible to the search loop |

Historify's documented role is storing and reusing normalized broker candles. That is useful infrastructure, rather than evidence of historical event completeness. [Official Historify documentation](https://docs.openalgo.in/new-features/historify).

## Three separate outputs

1. **Case database:** what happened, what was knowable, annotated charts, the full event population and data quality. Manual teaching examples can be imported as `SELECTED_SOURCE_EXAMPLE`; they do not enter the unbiased validation cohort automatically.
2. **Event study:** subsequent returns and excursions for all authenticated events under a fixed sampling protocol. This can begin before a complete entry/exit strategy exists. It establishes associations, not executable strategy returns.
3. **Strategy and portfolio backtest:** frozen rules, causal decisions, simulated orders/fills, costs, cash competition and outcome uncertainty. This starts only after the rules and data qualify.

These outputs have different denominators. “Eight of ten charts rose” and “the funded strategy made money after costs” are different claims.

## What is already done

- Cloned all nine requested/recommended projects into [repositiories](../../../repositiories/README.md), pinned their commits, and inspected relevant code and documentation. No third-party application or agent skill was installed or run.
- Documented the reuse decision for each project, including same-close fills, daily-flat options semantics, synthetic simulations, cost inconsistencies and licensing limits.
- Supplied a concrete data contract, experimental protocol, delivery backlog and an offline SQL feasibility prototype. The prototype's checks do not download data or place orders.
- Subsequently executed a separate, bounded daily research hypothesis on the retained real-event seed set; built a persistent database, source archive, simulated ledgers, ten case documents/charts and CSV exports. Cases and source coverage are detailed in the pilot above.

## What is not answered by this study

**There is no validated delayed-EP win rate, best entry, best stop or generalizable successful/failed criterion yet.** The initial feasibility pass supplied a schema scaffold. The subsequent pilot now contains real event/bar data and restricted historical simulations, with complete disclosure of outcome selection, reconstructed timing, proxy friction and unverified fills. It is not a completed production scanner, reference-data/accounting system or broker integration.

The current source-informed V04 strategy still has unresolved structure, confirmation, expiry and management fields. They remain unresolved; numerical values from the earlier DR comparator or third-party indicator examples have not been silently adopted. Actual account policy remains unset and execution remains disabled.

## Run the offline checks

From the workspace root:

```sh
python3 -I implementation-plan/delayed-ep/research-database/tools/check_research_design.py
python3 -I implementation-plan/delayed-ep/research-database/tools/check_populated_pilot.py
python3 -I implementation-plan/tools/build_plan.py --check
python3 -I implementation-plan/tools/validate_plan.py
```

The first command uses an in-memory SQLite database and fictional test records. The second checks replay fixtures and the actual populated release's sources, denominators and ledgers. See the [verification record](../../verification.md) for completed checks. Neither establishes a trading edge or actual execution quality.

The original SQL-only prototype validates declared timestamps, basic lineage, frozen versions, entry-fill records and report denominators. The subsequent pilot adds restricted episode P&L/cash calculations. Neither proves provider timestamps, arbitrary feature causality, universe completeness, financial extraction accuracy, full portfolio accounting or secure holdout access control. The run budget is a storage guard; the production trial ledger must count every hypothesis and external experiment as well. Database guards are not a substitute for an independently controlled research service.
