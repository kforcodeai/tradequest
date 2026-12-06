# Repository reuse and stack decisions

For the [POC](poc/README.md), reuse the existing local pilot before adopting another repository or framework. This document records options for the [full version](full/README.md).

The nine clones are useful building material, but none is the delayed-EP research platform. Reuse concepts and qualified adapters selectively; do not adopt a repository's execution assumptions as evidence that our strategy works. Study details and older limitations remain in the [prior review](../research-database/01-repository-review.md). The [expanded source register](sources/source-study.json) pins all nine commits and 43 inspected-file hashes. No third-party code was installed or executed for this review.

## Decisions for every existing clone

| Repository / pin | Reuse | Required adaptation or reason to defer |
|---|---|---|
| [OpenAlgo](../../../repositiories/openalgo/README.md), `a1b9e32506bc` | Optional read-only broker history adapter and Historify ingestion ideas | Historify upserts cached candles; research must retain original/revised objects and release manifests. Current symbol validation does not supply historical inactive coverage. Its allocation backtester and Analyzer mode do not establish delayed-EP historical portfolio semantics. AGPL-3.0 text observed. |
| [vectorbt-backtesting-skills](../../../repositiories/vectorbt-backtesting-skills/README.md), `05d9e8b12fa4` | Reporting, walk-forward and friction checklists as reference material | Inspected examples use close-derived signals with same-index close prices; rewrite timing before use. Examples are not qualified causal templates. README declares MIT; standalone license text was not found among tracked files. |
| [backtesting-autoresearch](../../../repositiories/backtesting-autoresearch/README.md), `771f5a483544` | Simple proposal/run/log discipline | Single-SBIN EMA experiment, rolling current-date history and full-sample weighted ranking do not supply a complete event population or protected evaluation. Same-close signals and benchmark backward fill require correction. MIT observed. |
| [Backtesting-NSE](../../../repositiories/Backtesting-NSE/README.md), `562dc214416f` | Future expired-options/data-adapter study, not initial equity engine | Inspected engine forces intraday flat; this conflicts with multiday EP. Cost comment/numeric value differ by a factor of ten. Reconcile fees against dated primary schedules. Historical data rights/coverage and sample reproduction remain open. MIT observed. |
| [nifty-options-research-lab](../../../repositiories/nifty-options-research-lab/README.md), `8074a5c612be` | Chronological research discipline, explicit negative results, pure decision/intent boundary | Options payoff logic is not equity execution. Stated sample/window heuristics are not universal robustness tests. Reported results were not independently reproduced. Its pure strategy function is a useful architectural pattern. MIT observed. |
| [dalal-street-skills](../../../repositiories/dalal-street-skills/README.md), `6fcc8d46032d` | Study ideas for stress fixtures and operator ergonomics | Time-machine resampling of recent intraday bars is synthetic, not multiyear historical EP. Capping stop loss at −1R hides adverse gap risk. Do not populate the real case database from those paths. MIT observed. |
| [claude-trading-skills-india](../../../repositiories/claude-trading-skills-india/README.md), `ef36e754d0d6` | Breadth/regime/momentum feature definitions and selected next-open/stop fixtures | Qualify historical membership, clocks, missingness, reference constraints and cost schedules. Replace hand-tuned composite scores with registered hypotheses. Catalyst strings are not authenticated evidence. Backtest engine is single-position and may force final exits. MIT observed. |
| [vectorbt](../../../repositiories/vectorbt/README.md), `07f5e85e83a5` | Optional vectorized feature screening and restricted deterministic comparisons | `from_signals` is not the reference engine for complex EP fills, cash/settlement, multiple intents and uncertainty. Broader order-function APIs exist but need qualification. License is Apache-2.0 with Commons Clause, not plain Apache-2.0. |
| [backtrader](../../../repositiories/backtrader/README.rst), `b853d7c90b67` | Optional compatibility spike against reference fixtures | Normal next-open and adverse stop-gap handling are useful. Defaults do not establish liquidity-limited fills; cheat modes, full fills and historical Indian constraints need explicit handling. GPL-3.0 observed. |

License observations identify dependency review work before copying or distributing code; this study does not resolve product-specific licensing obligations. A connector boundary is not automatically a license conclusion. Prefer independently specified contracts and verified calculations where reuse is unnecessary.

## Additional code study for this system plan

Four files were inspected beyond the prior 39-file audit:

1. [Pure strategy brain](https://github.com/sahilempire/nifty-options-research-lab/blob/8074a5c612beb12f592e78c4f9b9ac7f00e933f5/src/gab/brain.py): separates a decision from I/O and emits explicit intents. Adopt that separation for RC06. Do not import its options-specific policy or hardcoded instrument assumptions.
2. [Breadth calculations](https://github.com/Shubhamkumartrichy/claude-trading-skills-india/blob/ef36e754d0d634b4f7f3df532f16e4506ee79a4d/skills/market-breadth/scripts/breadth.py): moving-average participation, advance/decline, highs/lows and sector participation suggest RD38 features. Historical population and stale/missing-name denominators must be qualified. Arbitrary composite weights and labels are hypotheses, not calibrated probabilities.
3. [Regime calculations](https://github.com/Shubhamkumartrichy/claude-trading-skills-india/blob/ef36e754d0d634b4f7f3df532f16e4506ee79a4d/skills/market-regime/scripts/regime.py): trend, distribution/follow-through, drawdown and optional volatility features suggest RD37/RD40 studies. ETF-volume substitution must remain a declared proxy rather than index volume. Hand-set exposure ceilings are not our account policy.
4. [Momentum scanner](https://github.com/Shubhamkumartrichy/claude-trading-skills-india/blob/ef36e754d0d634b4f7f3df532f16e4506ee79a4d/skills/momentum-scanner/scripts/momentum.py): burst, pivot and relative-strength features are discovery candidates. User-supplied catalyst annotations do not establish an EP event. Inferred circuit bands, calendar assumptions and fixed scores require historical reference checks and separate testing.

The reuse decisions follow from inspected behavior and our required contracts. They do not imply those projects claim to solve our broader problem.

## Full target stack and adoption boundaries

| Layer | Choice | Why / boundary |
|---|---|---|
| Application | Python package, typed contracts, restricted rule AST, CLI first | Reuse current research skills; deterministic domain code accessible to researchers |
| Control state | Local serialized control first; PostgreSQL with migrations/roles when justified | Adopt for measured shared-control needs; source/cohort qualification precedes central DB setup |
| Evidence and datasets | Immutable content-addressed files/objects, Parquet manifests | Retain original evidence, reproducible versions and affordable analytical reads |
| Analytical queries | Per-worker DuckDB over permitted immutable partitions | No embedded shared-writer dependency; inspectable SQL and feature outputs |
| Simulation | Small owned event-driven reference engine and cash ledger | Explicit EP/Indian semantics and uncertainty; qualify any external accelerator against it |
| Orchestration | Control-DB job table, polling, leases, idempotent commits | Sufficient durable scheduling without a distributed platform dependency |
| Agents | Structured proposal/extraction/review interfaces; sandboxed code work | Replaceable assistants, no numerical or promotion authority |
| Evaluation | Separate protected process/storage/credentials | Final evidence and release verdict cannot be edited by the proposer |
| Research UI | CLI/reports first, then thin API and browser console | Makes cases/coverage/comparisons reviewable without delaying first research slice |
| Packaging | Locked dependency set and reproducible runtime image | Pin versions during implementation/qualification, not guessed from documentation today |

Do not install every candidate package as part of architecture planning. Choose supported versions through the implementation spike, capture locks/images, then rerun required fixtures after upgrades. Keep monetary/quantity precision and rounding explicit; external engine floating-point defaults do not define ledger correctness.

## Optional tools and what they do not replace

**Optuna:** optional bounded training-space proposer after hand-built research control works. Its FAQ advises client/server or other suitable storage for distributed studies and explains that parallel optimization is inherently harder to reproduce. Record exact suggestions and keep parameter selection serial where reproducibility matters. Our trial registry remains the authority. [Optuna FAQ](https://optuna.readthedocs.io/en/stable/faq.html).

**MLflow:** optional tracking/reporting projection of approved parameters, metrics and artifacts; useful if the console needs experiment comparison. It supports run/dataset tracking and local/server storage. Avoid a second independently editable result ledger and never expose final datasets through a development dashboard. [MLflow Tracking](https://www.mlflow.org/docs/latest/tracking/).

**Prefect:** optional adapter when multiple providers, schedules and operational dependencies make the simple scheduler costly to maintain. It supplies retries, delays and conditional retry behavior. Domain idempotency, scientific trial counting and immutable commits remain our responsibility. [Prefect retry documentation](https://www.prefect.io/docs/v3/how-to-guides/workflows/retries).

These adoption decisions are architectural judgments based on the documented capabilities, not a claim that one tool is universally superior. Defer optimizer, tracking server and orchestration framework until measured workflow needs justify them.

## Optional accelerator qualification

If measured runtime or a specific research question justifies an external engine, compare the reference ledger with the chosen adapter on identical fixtures: next-open signal, adverse stop gap, same-bar ambiguity, action-adjusted position, locked exit, partial fill, concurrent candidates and settlement cash. There is no requirement to implement several backtesting-library adapters before the researcher loop works. Reject adapters that cannot express required semantics or cannot be reconciled. A faster engine may accelerate qualified subsets; it never replaces the reference definition solely because its equity curve looks better.
