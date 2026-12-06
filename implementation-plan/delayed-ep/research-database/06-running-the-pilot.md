# Run and inspect the populated pilot

[Research index](README.md) · [Ten illustrated cases](05-pilot-casebook.md).

The live artifact is a local **research database**, [data/delayed_ep.sqlite](data/delayed_ep.sqlite). It contains real archived Indian earnings evidence and NSE daily bars, a restricted daily episode simulator, an execution/cash ledger, retained non-trades and two actual historical intraday-data gaps. It has no broker connection or order-routing capability.

## What was built

- Forty-four manually sourced earnings events across nine NSE stocks: INFY, TCS, TRENT, ZOMATO, PERSISTENT, BSE, M&M, COCHINSHIP and KPITTECH. Zomato's provider history uses ETERNAL; the historical NSE prices use ZOMATO.
- Primary evidence was checked for all 44 announcement dates: company/filing PDFs, company HTML, or archived renderings of the exact official page. Direct Infosys/TCS HTTP requests returned 403; the successful public web renderings are explicitly labeled excerpts, not raw HTML. Failed attempts remain archived.
- NSE daily archives were retrieved for 436 requested session dates; 3,842 EQ-series stock bars were normalized. Whole exchange files are retained as immutable source objects, even though only the nine selected stocks are loaded. Coverage is limited to requested windows, not continuous exchange-wide history.
- Forty-four daily-profile case records plus two distinct data-audit records; ten are marked `selected=1`, exactly two in each requested category. The full seed cohort is retained.
- Hypothetical decisions, orders, protective-stop replacements, fills, per-episode cash movements and fixed initial-risk outcomes. Every simulated fill has `fill_verified=0` and a declared timing precision.
- Ten Markdown case studies with price charts, selected/all-cohort CSV exports, hashes, source metadata and a frozen release manifest.

This is a restricted implementation of the research plan. Financial-fact extraction, an unbiased historical universe, production corporate-action/reference coverage, full portfolio allocation, calibrated market impact and live execution remain separate work.

## Quick commands

From the workspace root:

```sh
python3 -I implementation-plan/delayed-ep/research-database/tools/casebook.py summary
python3 -I implementation-plan/delayed-ep/research-database/tools/casebook.py list
python3 -I implementation-plan/delayed-ep/research-database/tools/casebook.py list --all
python3 -I implementation-plan/delayed-ep/research-database/tools/casebook.py show COCHINSHIP-2024-05-24
python3 -I implementation-plan/delayed-ep/research-database/tools/casebook.py bars COCHINSHIP --start 2024-06-10 --end 2024-06-24
```

`summary`, `list`, `show` and `bars` open SQLite read-only. `show` may return both a daily record and a stricter audit for the same event; the profiles are intentionally distinct. No credentials are required.

## Exact daily hypothesis

The [daily profile](pilot-profile.json) is separate from the incomplete practitioner/source-informed strategy draft. The initial numeric rules were recorded before outcome classification. Later cohort expansion and implementation corrections are documented; there is no untouched validation claim.

1. Treat a date-only earnings announcement conservatively as available at 23:59:59 IST. The next observed session is the response session. Compare its close and open to the preceding observed close; at least one return must be +2% or greater.
2. At response offsets 4–15, review the **previous** three completed sessions, excluding the confirmation day's range. Base depth is `max(high) / min(low) - 1`, with a 10% maximum. A confirmation requires the current completed close above that base high.
3. Review the next opening print. The hypothetical buy price is open plus 10 basis points. Reject it if above `confirmation close × 1.01`, below invalidation, or if structural width exceeds 8%.
4. Initial stop is `base low × 0.999`. Each episode has an independent hypothetical ₹100,000 account, a ₹500 initial gross risk budget and a ₹100,000 notional cap. Round shares down. Sizing uses the observed open/proxy before the simulated order decision; it is not an order sized and submitted into an unknown opening auction.
5. Start protection with the entry. After three completed holding sessions, raise the stop to the larger of its existing value and `last three completed lows × 0.999`, effective next session. No adds or retries. After 15 completed holding sessions, use a next-open exit proxy.
6. A carried stop gapped through uses the adverse open proxy; an intrabar touch uses the stop minus slippage. These model assumptions do not verify actual sellability, queue priority or the exact intraday path.

Completed-bar decisions are timestamped at the conservative end-of-day bucket. Open-only reviews occur after the opening print and contain only that opening value and prior information. Normal-session clock assumptions are used for the modeled fills; all filled entry/exit dates in this release are weekdays. Complete historical session qualification is still required for a production replay. An internal snapshot using an earlier completed-bar review timestamp was preserved under `data/development/` before final checks.

Final causality review also corrected incomplete-follow-up handling: truncating later data preserves an already knowable entry and censors the open exposure. It no longer suppresses the entry merely because the future expiry window is incomplete. Numeric trading thresholds and the observed 44-episode classifications did not change. Earlier implementation releases remain history; use the latest-release pointer for reports and counts.

The charge proxy is **20 basis points per side plus ₹25 on exit**, with **10 basis points adverse slippage per fill**. It is not a certified historical tariff. Dividend receivables use reported provider action values with raw-price unit reconciliation; they are not assumed settled/reusable cash. Splits during an episode require reconciliation rather than silent reuse of adjusted prices. Raw NSE and provider prices differed by factors of two or three in some older PERSISTENT/BSE windows; the raw NSE series is the execution-price authority here.

## Reproduce from cached evidence

```sh
python3 -I implementation-plan/delayed-ep/research-database/tools/build_pilot_database.py
python3 -I implementation-plan/delayed-ep/research-database/tools/render_casebook.py
python3 -I implementation-plan/delayed-ep/research-database/tools/check_populated_pilot.py
```

The builder performs no network retrieval by default. It verifies required cached audit evidence and uses existing raw objects. Identical inputs retain the same release without duplicating cases. Changed input/code manifests create a different release; consumers must filter by the release in [latest-release.json](data/latest-release.json). Chart generation additionally needs Matplotlib:

```sh
uv run --no-project --with matplotlib python implementation-plan/delayed-ep/research-database/tools/render_casebook.py --charts
```

## Explicit network collection

These commands download public sources; they do not start OpenAlgo or connect to a broker:

```sh
python3 -I implementation-plan/delayed-ep/research-database/tools/collect_pilot_sources.py
uv run --no-project --with pypdf python implementation-plan/delayed-ep/research-database/tools/authenticate_pilot_events.py
python3 -I implementation-plan/delayed-ep/research-database/tools/prepare_pilot.py --nse
python3 -I implementation-plan/delayed-ep/research-database/tools/build_pilot_database.py --collect-audit
```

Requests are cached by URL; payloads are content-addressed. `--refresh` on the collector saves a previous request record before replacing its pointer. Browser-rendered excerpts and the visually checked Zomato cover are retained evidence; the HTTP collector cannot automatically recreate that browser-rendering step. New or revised documents require review, not blind reuse of a historical visual check. Source rights remain `UNVERIFIED`; local retrieval is not a redistribution license.

## Useful SQL

Open SQLite with your database viewer and select the latest release from the pointer file. These examples use bound `:release` rather than silently combining different versions.

```sql
SELECT classification, case_kind, COUNT(*) AS retained, SUM(selected) AS examples
FROM pilot_case WHERE release_id = :release
GROUP BY classification, case_kind;

SELECT event_id, classification, label_status,
       net_pnl_mu / 1000000.0 AS net_pnl_proxy_inr,
       net_r_on_initial_risk_sum
FROM v_pilot_casebook
WHERE release_id = :release AND selected = 1;

SELECT pc.event_id, f.price_mu / 1000000.0 AS proxy_price, f.qty,
       f.charges_mu / 1000000.0 AS proxy_charge, fe.precision, fe.fill_verified
FROM pilot_case pc
JOIN attempt a ON a.cohort_id = pc.cohort_id
JOIN order_intent o ON o.attempt_id = a.id
JOIN fill f ON f.order_id = o.id
JOIN fill_evidence fe ON fe.fill_id = f.id
WHERE pc.release_id = :release AND pc.selected = 1;
```

## Interpret the ten examples correctly

The winner/loser signs are simulated results under the declared friction and execution assumptions. One positive example is only a few rupees above breakeven and fails a doubled-charge sensitivity check. A policy-blocked entry has no trade P&L. A non-trigger has no fabricated fill. The two data audits have unknown outcomes and no trades under their stricter profile.

The TCS audit is a real post-earnings candle that touches both hypothetical trigger and stop levels; it is not a qualified trade under the daily baseline. The other audit tests missing intraday execution evidence for a separate genuine earnings episode. Both requests returned a specific historical-coverage error. Daily prices exist; this provider's one-minute data for those dates does not. A different historical data supplier may resolve the gaps.

The stocks/events and displayed cases were selected during source discovery and outcome-based example collection. The 44-event cohort is not representative or survivorship-free, and the ten-case sample is deliberately balanced by category. Do not estimate a delayed-EP win rate, a best criterion or a portfolio return from it. The next research release should preregister a complete event population and independent validation interval, qualify historical actions/session/fees/liquidity inputs, and obtain finer execution evidence.
