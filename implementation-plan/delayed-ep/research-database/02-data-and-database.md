# Indian data, database and synchronization

[Research index](README.md). These are engineering proposals; provider history, completeness, rights and prices have not been purchased or qualified.

Execution update: the [populated pilot](05-pilot-casebook.md) now demonstrates a limited public-source event/bar archive. The production qualification requirements below still apply; the pilot is not a complete point-in-time universe, original-receipt archive or licensed historical execution feed.

## Define the population before looking for winners

Start with **all authenticated quarterly earnings events** in the chosen historical universe and date range. Earnings is a bounded first catalyst class, not a claim that every delayed EP is earnings-driven. Keep other news catalysts in a separate extension with its own authentication protocol.

Produce one cohort record per event × eligible instrument × strategy family × experiment, even if no attractive chart forms. Two discovery pipelines—reaction-first and fundamentals-first—can select different subsets from the same event ledger. Store the discovery reason and preserve their overlap; do not double-count the same funded opportunity.

For first data qualification, propose a stratified sample of approximately 30 issuers and 100 event documents, including dull reactions, failed breakouts, renamed/inactive securities and action dates. This is an integration sample, not a statistically sufficient validation sample. After qualification, define a multi-year point-in-time population before examining conditional P&L. Historical NIFTY 200 membership can bound an engineering pilot if available; today's constituents applied backward cannot support an unbiased historical NIFTY 200 claim. A later broad mainboard universe may be needed because liquidity/capitalization filters can exclude many practitioner examples.

Named video winners go into the casebook with `selection_method=SELECTED_SOURCE_EXAMPLE`. They are useful for interpretation and conformance cases; they cannot form the strategy's validation population.

## Required datasets and source feasibility

| Input | Starting source / route | Why it is necessary | Qualification question |
|---|---|---|---|
| Earnings/catalyst filings and attachments | NSE corporate announcements/results; BSE as a second dissemination source; licensed archive if history is insufficient | Authenticate event, original figures and time | Does the archive retain original attachments, corrections and usable dissemination timestamps over the requested years? |
| Financial facts | Parse original XBRL/PDF into versioned facts; dual review of material/ambiguous fields | Comparable revenue/EPS and exceptional-item analysis | Standalone vs consolidated, units, quarter vs cumulative, restatement and negative/zero comparison bases? |
| Daily raw equity OHLCV and turnover | NSE archive/licensed data; qualified broker/OpenAlgo cross-check | Response, bases, liquidity, reference marks | Are retired instruments, missing sessions, series changes and corrections covered? Raw or adjusted? |
| Intraday candles / quotes | Qualified licensed vendor or broker history via OpenAlgo | Resolve entry/stop sequencing and time-of-day liquidity | How many years, inactive symbols, timestamps, missing bars and redistribution rights? Bid/ask/depth is a separate product |
| Security identity and universe | Historical exchange security files, listing/delisting/rename notices; index constituent service for index cohorts | Avoid survivorship and symbol collisions | Effective dates and original known dates? Include securities that disappeared? |
| Corporate actions | Exchange action filings plus licensed action/reference history if needed | Splits/bonuses, dividends, mergers and demergers alter prices, shares and cash | Is the economic entitlement handled, including delayed listing/credit, rather than just a price factor? |
| Sessions, ticks, bands and trading restrictions | Effective-dated exchange circulars/reference files | Valid order times/prices and sale/entry feasibility | Special sessions, halts, suspensions, band changes and cash/product restrictions on each historical day? |
| Benchmarks and sector membership | NSE/NSE Indices data with versioned membership | Market/sector context and matched controls | Price vs total-return series; sectors and constituents as of decision time? |
| Fees and settlement/cash rules | Dated exchange/statutory schedules and chosen broker tariff | Net outcomes, cash availability and capacity | Can each trade date select the applicable schedule? Fixed, side-specific, delivery/intraday and DP charges? |

NSE exposes [corporate announcements](https://www.nseindia.com/companies-listing/corporate-filings-announcements), [financial results](https://www.nseindia.com/companies-listing/corporate-filings-financial-results) and [corporate actions](https://www.nseindia.com/companies-listing/corporate-filings-actions). These pages establish source locations, not a completeness guarantee or a stable bulk API. BSE's public announcements page returned HTTP 403 during this review; do not build feasibility around unrestricted scraping.

NSE's [daily archive directory](https://www.nseindia.com/resources/historical-reports-capital-market-daily-monthly-archives) includes price/volume archive routes. [NSE Data & Analytics](https://www.nseindia.com/static/nse-data-and-analytics) offers historical and corporate data products; [NSE Indices](https://www.niftyindices.com/offerings/data-subscription) describes constituent data subscriptions. Obtain sample coverage, permitted storage/use, inactive-security support and a quote before selecting a paid source. No provider is selected, no price quoted and no completeness promised here.

## Time and identity contracts

Store UTC epoch timestamps and the original timestamp text/timezone. Use `Asia/Kolkata` and an effective-dated session calendar when mapping to trading sessions; do not encode “next day” as a calendar-day increment.

Keep distinct:

- `period_end`: accounting period; never the release time.
- `published_at`: claimed original dissemination time, with source and precision.
- `captured_at`: when our collector actually received this payload.
- `available_at`: earliest time this particular input could be used under the replay protocol, including dissemination/processing lag.
- `computed_at` / `recorded_at`: actual research processing time. Backfilled calculations performed in 2026 must not be described as having been computed live in 2020.
- `effective_from/to`: when an instrument, action, membership or rule applies economically.

Strict forward evidence requires actual receipt/processing timestamps. Retrospective data may use `RECONSTRUCTED_CONSERVATIVE` availability based on documented original publication plus a preregistered lag. Report that as reconstructed research, not proven historical live availability. Unknown publication time is an explicit quality state: use a conservative later decision cutoff or exclude that event from timing-sensitive analysis. Never silently assume pre-open availability for a date-only filing.

An intraday event may become available before the session closes. Its pre-event and post-event bars must be separated; daily OHLC cannot establish that the day's high occurred after the event. An after-close event's first full response session is the next eligible session. Session mapping, not a generic D0 convention, determines eligibility.

Use an issuer ID, instrument ID and dated aliases. ISIN is a useful reference field, but corporate reorganizations and new securities still require explicit continuity mappings. NSE and BSE prints are venue-specific instruments; cross-exchange event duplicates do not justify merging their prices or adding their volume indiscriminately. Retain all source observations, assign a canonical event and preserve revision/supersession relationships.

## Storage and service boundaries

```mermaid
flowchart TD
    A[Exchange / licensed event and reference archives] --> R[Immutable raw objects + hashes]
    B[Broker / vendor candles] --> C[Optional OpenAlgo Historify cache]
    B --> R
    C --> R
    R --> N[Normalize + quality checks + versioned Parquet]
    N --> D[Frozen dataset release manifest]
    D --> E[Event cohort + as-of feature snapshots]
    E --> H[Blind case review and case viewer]
    E --> S[Frozen strategy reference replay]
    S --> L[Decision / order / fill / cash ledgers]
    H --> Q[Research reports]
    L --> Q
    D --> Q
```

Raw objects are append-only under content hashes. Suggested layout: `raw/{source}/{retrieval-date}/{sha256}`, normalized Parquet partitioned by venue/timeframe/date, and manifests naming exact versions. A corrected candle produces a new object and release; it does not rewrite the release used by an old experiment. Preserve raw unadjusted execution prices separately from action-aware feature/total-return series, with explicit conversion factors and dates.

SQLite is enough for one local research writer and the included prototype. DuckDB reads columnar bars/features; do not duplicate hundreds of millions of candles in the metadata store. Move metadata/work queues to PostgreSQL when multiple ingestion/review/replay workers require concurrent writes. Object storage can initially be a local directory with backups. Neither a message broker nor a separate microservice is required for the first local release.

OpenAlgo's DuckDB can remain an operational cache. Snapshot its output into our release system before use. Historify's upserts are why experiments must not query a continually changing cache without a frozen export. [Code evidence](01-repository-review.md#openalgo-useful-collection-layer-incomplete-research-system).

## Logical records

| Record | Essential contents and relationship |
|---|---|
| Raw artifact / dataset release | Source URI, capture time, hash, rights state; immutable release contains specific object versions, quality report and coverage |
| Issuer / instrument / alias | Venue/series/type, dated identity and source; listing and delisting retained |
| Session / market-rule version | Actual trading window, calendar/version; tick, bands, restrictions and cash rules are dated reference inputs |
| Event / event revision | Issuer, period/type, canonical identity; original/corrected document, dissemination and availability basis |
| Financial fact / action revision | Value/unit/semantics, original source locator and as-of availability; economic action handling separate from adjusted chart data |
| Cohort membership | Every event/instrument/family in the declared population; eligibility, missing/unknown reasons and eventual funnel state |
| Feature snapshot | Inputs/release/code hashes, observation cutoff, maximum input availability, initial reaction, structure and market context |
| Human annotation | Reviewer/rubric/version, blind chart cutoff, disagreement; descriptive labels distinguished from replay-eligible rules |
| Profile / experiment / run | Frozen complete rule artifact, all trials, code/data/cost/fill/risk/split versions, search budget and fold |
| Decision / attempt | Timestamped reason/action, feature references; repeated attempts linked to one catalyst and its total budget |
| Order / fill / position / cash event | Desired order, activation, rejection/partial/no fill; execution price/quantity, charges and accounting movements |
| Outcome / case view | Observed/unknown/censored state, net cash P&L, fixed risk denominator, excursions and chart references; future outcomes never fed back into input features |

The executable [SQLite schema](schema.sql) covers a subset: source artifacts/releases, identities, sessions/universe, events, snapshots, cohort/decision/attempt/order/fill records and event outcomes. Full financial-fact extraction, action accounting, human-review UI, positions/cash accounting, authorization and application migrations are **future work**. It must not be described as the complete system.

## Features to preserve before choosing filters

Store continuous values and missing reasons, not only pass/fail flags. Derive bins with boundaries learned/frozen on training data only.

| Group | Examples at a declared decision cutoff |
|---|---|
| Catalyst | Release time bucket, document type, comparable revenue/EPS levels and changes, profit sign transition, exceptional items, revisions, prior-event history |
| Initial response | Gap, return from pre-event reference, range/ATR, close location, full-session RVOL and turnover; intraday events handled separately |
| Delayed structure | Sessions since event, advance from event, base length/depth/tightness, contraction, relevant prior highs/lows, pullback and reset flags |
| Entry context | Confirmation protocol, trigger/maximum price, structure stop width, opening scenario, spread/liquidity estimate, band headroom, age/staleness |
| Market and sector | Lagged benchmark trend, volatility, breadth from the historical universe, sector-relative strength and concurrent event congestion |
| Capacity and risk | Trailing turnover, proposed participation, portfolio/sector occupancy, cash reservation, stop and stressed gap risk |

Do not store “institutional buying” as observed fact inferred from a candle. Do not use later maximum excursion, later earnings revisions, future-confirmed swing lows or final full-session volume to qualify an earlier entry. Prior-volume baselines exclude the current completed bar; intraday volume comparisons require time-of-day baselines or a separately declared method.

## Synchronization and reproducibility

Use idempotent jobs keyed by source, instrument/event, interval and requested span. A job attempt writes a raw artifact first, then normalized output, then quality checks; only successful committed units advance the watermark. Retrying a page must not lose a filing or create a second economic event. Pagination windows deliberately overlap with deduplication; source IDs and document hashes both matter.

Each material stage consumes immutable IDs, produces new immutable IDs, and records input/output hashes and software version. A release is published atomically only after coverage checks pass. A replay pins that release for its whole run. A later correction creates a successor release; rerunning creates a new run and a diff report. Previously published experiment results remain reproducible.

If a corrected event becomes available during a simulated holding period, process it at its available time under the frozen event-review policy. Do not use it to rewrite an earlier decision. New competing catalysts either close the event-study window or begin a linked overlapping-event label according to a preregistered protocol.

No automatic historical-to-live synchronization is part of this delivery. Later shadow mode should consume the same normalized contracts and profile engine, but keep forward receipt timestamps, independent portfolio state and broker reconciliation.

## Quality gates and data gaps

For each instrument/session, distinguish `PRESENT`, `NON_TRADING`, `SUSPENDED`, `NOT_LISTED`, `NO_TRADE` and `MISSING_UNKNOWN`. Do not forward-fill OHLC or substitute zero volume for a missing bar. Validate OHLC inequalities, duplicate keys, timestamp alignment, negative values, gaps, action-date discontinuities, series/identifier transitions and a second-source sample. Preserve disagreements rather than choosing whichever price improves results.

Completeness is measured against expected sessions, securities and event counts, with exclusions visible by year, cap/liquidity bucket and outcome availability. Require the agreed threshold **in every important stratum**, not merely a good global percentage. A cohort's population count must reconcile to all terminal/missing states. Unknown/censored outcomes stay out of observed win-rate denominators and remain in coverage reports.

Missing intraday/order-book history does not always block a daily event study. It does block claims about exact intraday fills, circuit-queue execution or which of stop/target happened first. Report a daily conservative replay and explicit optimistic/pessimistic bounds where defensible; prioritize finer data for ambiguous cases using a coverage rule that does not select only winners.

## Scale and procurement

Illustrative sizing: 2,000 securities × 250 sessions × 8 years ≈ 4 million daily rows. At an illustrative 375 one-minute bars/session, full minute coverage would be about 1.5 billion rows; actual historical sessions and listed populations vary. Compressed storage and query latency must be measured on a sample, not promised from row counts.

Start with broad daily/reference/event coverage and fetch a preregistered intraday window around **all** qualifying candidate episodes, including failures and non-triggers. Retain retrieval failures as missing states. This reduces cost but still requires enough pre-entry history and the whole holding/exit window. Event-triggered retrieval cannot recover unavailable delisted history by itself.

The main feasibility risk is historical point-in-time completeness and rights, not the SQLite schema. Before choosing a vendor, request representative old/inactive/action-date samples, original event timestamps, adjustment documentation, candle retention, correction policy, permitted retention/export and a written coverage/cost proposal. If only current-survivor prices and today's financial statements exist, label the output exploratory and do not publish a historical strategy edge.
