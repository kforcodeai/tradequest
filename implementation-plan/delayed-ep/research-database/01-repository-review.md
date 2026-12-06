# Repository study and reuse decisions

[Research index](README.md). Read-only source study as of 9 November 2026. The nine shallow checkouts are in [repositiories](../../../repositiories/README.md); full SHAs, dates and provenance are in the [clone manifest](../../../repositiories/manifest.json). Findings below concern the pinned versions and selected inspected paths, not a complete security, correctness or performance audit. README claims and bundled results were not independently reproduced.

## Fit for this delayed-EP project

| Repository and pinned HEAD | Useful contribution | Decision for our first release | License found in checkout |
|---|---|---|---|
| `marketcalls/openalgo` · `a1b9e32506bc` | Broker abstraction, Historify, history API, charting and later paper/live infrastructure | Optional read-only candle collector/cache; own event/evidence/replay layer required | AGPL-3.0 text in `License.md` |
| `marketcalls/vectorbt-backtesting-skills` · `05d9e8b12fa4` | Templates, reporting and experiment workflow references | Study; rewrite selected examples before causal research | README declares MIT; no standalone license text among tracked files |
| `marketcalls/backtesting-autoresearch` · `771f5a483544` | Small autonomous optimization loop and experiment logging | Borrow the workflow idea with a frozen harness and strict research controls | MIT |
| `bhawuk-arora/Backtesting-NSE` · `562dc214416f` | Expired options data adapters, bar replay, tranche/portfolio records | Defer to a separately scoped options project | MIT |
| `sahilempire/nifty-options-research-lab` · `8074a5c612be` | Out-of-sample reporting guard and negative-result research | Use as research-process reference; no delayed-equity edge inference | MIT |
| `Adityaraj0421/dalal-street-skills` · `6fcc8d46032d` | Indian-market tools, risk/journal/reporting concepts | Supporting reference only; synthetic Timemachine is not our historical replay | MIT |
| `Shubhamkumartrichy/claude-trading-skills-india` · `ef36e754d0d6` | Explicit next-open simulation, gap handling, costs and walk-forward examples | Stronger timing reference; still needs event, portfolio and historical-data extensions | MIT |
| `polakowo/vectorbt` · `07f5e85e83a5` | Fast array-oriented research and portfolio simulation APIs | Optional feature/event-study and bounded comparison engine | Apache-2.0 **with Commons Clause**; not plain Apache-2.0 |
| `mementum/backtrader` · `b853d7c90b67` | Event-driven multi-feed engine, orders, fills and commission hooks | Candidate reference-replay adapter after conformance qualification | GPL-3.0 text |

These are source observations, not legal interpretations. Preserve notices and review the intended integration/distribution model before code reuse. No copied third-party implementation is included in the SQL prototype.

## OpenAlgo: useful collection layer, incomplete research system

Historify downloads broker candles to DuckDB, tracks jobs/catalogs and supports imports/exports and schedules. The public history request distinguishes `source: "api"` from `source: "db"`. Broker entitlements, available dates and supported intervals still control what exists. Current symbol validation is not proof that inactive historical securities are recoverable. A completed bulk job also needs per-symbol quality checks. [Historify](https://docs.openalgo.in/new-features/historify), [history API](https://docs.openalgo.in/api-documentation/v1/data-api/history).

Actual storage matters: [`database/historify_db.py`](https://github.com/marketcalls/openalgo/blob/a1b9e32506bce21403a8614dddeed0ab61fd519a/database/historify_db.py#L231) keys candles by symbol/exchange/interval/timestamp; its [upsert](https://github.com/marketcalls/openalgo/blob/a1b9e32506bce21403a8614dddeed0ab61fd519a/database/historify_db.py#L694) replaces OHLCV/OI on conflict. This is appropriate cache behavior but does not retain every prior provider revision. Export raw responses with source identity and hashes before normalization; use our own immutable release manifest for each experiment.

[`services/history_service.py`](https://github.com/marketcalls/openalgo/blob/a1b9e32506bce21403a8614dddeed0ab61fd519a/services/history_service.py) implements separate broker/database paths. Missing cached data must not silently become an assumed zero-volume session. Qualification must test each chosen broker, retired symbol, interval, date span and adjustment behavior. No such account-level trial was possible from public source inspection.

The collector adapter should accept a request with `symbol`, `exchange`, `interval`, `start_date`, `end_date` and `source`, inject the API key at runtime, and redact it from stored request metadata. Use the exact source literals `api` or `db`; `broker` is rejected. History timestamps are Unix **seconds**, while some chart interfaces use milliseconds. Record the unit at each boundary and validate the resulting exchange-session date. Archive the response and its coverage/errors before converting it to Parquet. The official contract's field and timestamp semantics are documented in the [history API](https://docs.openalgo.in/api-documentation/v1/data-api/history).

OpenAlgo has multiple features that must stay distinct:

- **OpenScript backtest:** historical chart-strategy execution. The reviewed frontend delegates to the `openalgo-script` package through [`backtestFold.ts`](https://github.com/marketcalls/openalgo/blob/a1b9e32506bce21403a8614dddeed0ab61fd519a/frontend/src/lib/trading/backtestFold.ts). Its complete package fill engine was not audited here. The frontend supplies a regular session window for the run; our research needs effective-dated special sessions as well. [OpenScript documentation](https://docs.openalgo.in/new-features/openscript).
- **Portfolio analytics/backtesting:** allocation and rebalance scenarios over historical returns. This does not specify an earnings-triggered scanner, structural stop or delayed-EP entry grammar. [Portfolio analytics](https://docs.openalgo.in/new-features/portfolio-analytics).
- **Analyzer/sandbox:** forward paper execution against incoming market data. It cannot replace historical backtesting or establish historical queue fills.
- **Live deployment:** a separate operational system. The documented OpenScript pause/scheduled stop leaves positions open; it is not equivalent to closing them. Nothing in this study activates it.

**Verdict:** use OpenAlgo if its qualified broker route reduces collection effort. Keep the canonical research store and research service independent of its trading API. No catalyst ledger, original earnings revisions, point-in-time universe or proven sellability model was established by the reviewed history/cache paths.

## VectorBT skill templates: helpful material, examples need repair

The checkout has six agent skills, twenty rule files and twelve template directories. Their presence is not a delayed-EP implementation. Agent instructions were read as source material; they were not installed or invoked.

The checked-in [`SBIN_ema_crossover_backtest.py`](https://github.com/marketcalls/vectorbt-backtesting-skills/blob/05d9e8b12fa408f1373c6b79620f8a5473fb874c/backtesting/SBIN_ema_crossover_backtest.py) computes crossovers using current closes and calls `Portfolio.from_signals(close, entries, exits, ...)` without an explicit next-open price or execution delay. The [walk-forward template](https://github.com/marketcalls/vectorbt-backtesting-skills/blob/05d9e8b12fa408f1373c6b79620f8a5473fb874c/.claude/skills/vectorbt-expert/rules/assets/walk_forward/template.py) repeats this pattern. Those particular examples are unsuitable as-is for a decision requiring a completed candle and a later executable fill. This is a finding about selected examples, not a claim that all templates have the same defect.

The pitfalls reference usefully mentions survivorship, lookahead and holdouts. Its generic trade-count confidence table is not a statistical guarantee; dependence, effect size and multiple testing matter. Flat cost assumptions and indicative slippage values require replacement with dated, instrument-specific schedules and stress cases.

**Verdict:** retain reporting/feature ideas. Correct timing, freeze data and verify fast-engine results against the reference replay before adopting a template. The README declares MIT, although a standalone copyright/license notice was not found; preserve and resolve the required attribution/notice details when copying code. The skills were not installed.

## Backtesting-autoresearch: optimization is not validation

The inspected [`ema_crossover_sbin/backtest.py`](https://github.com/marketcalls/backtesting-autoresearch/blob/771f5a4835445f5891dabcb0badc2237603bbbb4/ema_crossover_sbin/backtest.py) downloads a rolling fifteen-year `SBIN.NS` adjusted series with dates derived from `datetime.now()`. It uses unshifted signals from `strategy.py`, a flat fee approximation and one composite score on that period. Benchmark alignment includes `.bfill()`, which can introduce unavailable early benchmark values if the beginning is missing.

[`program.md`](https://github.com/marketcalls/backtesting-autoresearch/blob/771f5a4835445f5891dabcb0badc2237603bbbb4/ema_crossover_sbin/program.md) describes repeatedly changing the strategy and keeping a higher score. That loop does not create independent unseen validation. A score combining CAGR, Sharpe and drawdown is also an objective choice, not evidence of economic edge. Fresh downloads make comparisons drift unless snapshots are frozen.

**Verdict:** useful small example of an experiment loop. Our loop must register every attempted hypothesis, use immutable input releases, bound its search budget, preserve failed trials, and hide the final holdout. The agent may propose rules; it cannot edit the evaluation harness, discard bad outcomes or evaluate its proposals on the final test set.

## Bhav / Backtesting-NSE: different instrument and holding model

The README describes expired-option premiums from Upstox, Parquet caching and generated strategy classes. The code supports that options-oriented architecture. [`bar_engine.py`](https://github.com/bhawuk-arora/Backtesting-NSE/blob/562dc214416fd974eb41082b05e131c523e49023/bhav/engine/bar_engine.py#L98) explicitly closes positions at the configured square-off time, with a final-bar backstop: **daily-flat semantics**. Delayed cash-equity positions can remain open for many sessions.

[`strategy.py`](https://github.com/bhawuk-arora/Backtesting-NSE/blob/562dc214416fd974eb41082b05e131c523e49023/bhav/engine/strategy.py#L133) prices requests from a same-timestamp or earlier option close. No later-bar lookup is useful, but a close-dependent signal still needs a later executable order and a staleness limit. This API alone does not provide that guarantee.

There is a concrete cost inconsistency: [`costs.py`](https://github.com/bhawuk-arora/Backtesting-NSE/blob/562dc214416fd974eb41082b05e131c523e49023/bhav/engine/costs.py) describes an exchange rate of `0.03503%` while `exchange_txn_rate = 0.00003503` corresponds to `0.003503%`. That is a factor-of-ten mismatch between comment and multiplier; this study does not certify the correct historical tariff. The module also uses static rates described as current in 2025.

The bundled workbook/build script is described as sourced from Upstox, with only a subset of neighboring strikes on some days. It was not independently authenticated here. Nearest-available-strike fallback would change a specified options strategy and needs an explicit exclusion policy.

**Verdict:** potentially useful for a later expired-options study after data/fill/cost qualification. It is not the foundation for the current long cash-equity delayed-EP database.

## Nifty options research lab: good reporting guard, separate evidence

[`src/gab/research.py`](https://github.com/sahilempire/nifty-options-research-lab/blob/8074a5c612beb12f592e78c4f9b9ac7f00e933f5/src/gab/research.py) refuses a headline without an attached out-of-sample result. This is a useful reporting guard, though it cannot detect every form of repeated test-set tuning. Its minimum-trade and all-windows-positive heuristics are local conventions, not universal validation criteria.

The repository contains both a **synthetic mechanics harness** in `src/gab/backtest.py` and reported real-data option studies in `docs/research/03-our-test-results.md`. Do not confuse them. The latter reports strategies losing after costs and parameter winners failing out of sample. We have not reproduced the datasets, calculations or reported performance; no options finding demonstrates a delayed-equity edge.

**Verdict:** adopt the separation of exploratory and unseen results, and report negative results. Do not import its numerical return claims or fee defaults into our project.

## Dalal Street skills: Monte Carlo is a different question

[`nse-timemachine/timemachine.py`](https://github.com/Adityaraj0421/dalal-street-skills/blob/6fcc8d46032dd551ad89c51745fd95a32db5edfa/nse-timemachine/timemachine.py) resamples recent intraday bar patterns to construct synthetic paths. That answers a simulation question conditional on its resampling model. It does not reconstruct a stock's actual sequence of earnings, base formation and subsequent fills across historical regimes.

The module's documented stop convention makes a stop-out exactly `-1R` even after an adverse open through the stop. An overnight delayed-EP model must allow worse losses and delayed exits. Recent price pools also omit the authentic catalyst and historical universe required here. Other risk, reporting and journaling helpers remain useful ideas, subject to verification of their market-rule assumptions.

**Verdict:** supporting tooling reference; never label its synthetic probabilities as historical delayed-EP win rates.

## Claude trading skills India: better causal reference, still single-instrument

The inspected [`backtest-lab/scripts/backtest.py`](https://github.com/Shubhamkumartrichy/claude-trading-skills-india/blob/ef36e754d0d634b4f7f3df532f16e4506ee79a4d/skills/backtest-lab/scripts/backtest.py#L610) actually queues close-based decisions for the next open. Its replay processes pending exits/entries, gap-through stops and targets, and chooses the stop when both are touched. This is more appropriate causal timing for a daily prototype than same-close examples.

Limits remain material: one instrument/one position; generic technical strategies; approximate static circuit checks; current helper cost assumptions; forced last-close liquidation. A band-touch approximation does not establish historical queue sellability. Forced liquidation is also inappropriate when the final session is untradeable; our final exposure must remain marked/censored in that case.

**Verdict:** use the sequence as a reference and selected MIT code only after attribution and conformance review. Add event authentication, historical metadata, no-fill/unknown states, multiple stocks sharing capital, and versioned management. Current executable code was studied, not run or adopted.

## Foundation engines

**VectorBT:** the pinned [`Portfolio.from_signals` documentation in code](https://github.com/polakowo/vectorbt/blob/07f5e85e83a5286c396f4ecfd55dfaa05f25442d/vectorbt/portfolio/base.py#L2307) explicitly warns to place the execution price after the signal. It also documents one order per symbol/bar and stop priority for that API. Cash-sharing and more flexible order functions exist; therefore the library is not inherently single-asset or inherently biased. The limitation is the chosen API/model. Our use should begin with causal feature/event studies and simple replay comparisons, with any faster simulation qualified separately. Its Commons Clause materially affects some commercial redistribution/service uses; investigate before selecting it as a product dependency.

**Backtrader:** [`_try_exec_market`](https://github.com/mementum/backtrader/blob/b853d7c90b6721476eb5a5ea3135224e33db1f14/backtrader/brokers/bbroker.py#L853) ordinarily waits until after order creation and uses the next open. [`_try_exec_stop`](https://github.com/mementum/backtrader/blob/b853d7c90b6721476eb5a5ea3135224e33db1f14/backtrader/brokers/bbroker.py#L921) uses an adverse open for a gap-through stop. These are helpful foundations. Cheat-on-close/open settings, default full-size fills without a volume filler, and generic slippage matching require explicit configuration. Indian bands, historical tick sizes, cash eligibility, special sessions, actions, delistings and order-queue uncertainty need extensions. The pinned HEAD is dated April 2023; compatibility and maintenance effort require a small spike before commitment. GPL terms need review before distribution.

**Decision:** build the domain/data contract first. Select a simulator only after it passes the [causality and execution cases](03-backtest-and-experiments.md#conformance-before-parameter-search). Do not mistake a ready-made technical backtest or an agent skill for a delayed-EP research platform.
