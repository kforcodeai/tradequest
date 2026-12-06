# 10 · TCS · DATA_MISSING

[Casebook index](../05-pilot-casebook.md). Earnings announcement date: **2025-04-10**. [Primary source](https://www.tcs.com/who-we-are/newsroom/press-release/tcs-financial-results-q4-fy-2025).

Database case ID: `pilot-5347e7dc0a9eae1dca21-DATA_QUALIFICATION-run-TCS-2025-04-10`. Case kind: `DATA_AUDIT`. Source price basis: NSE contemporaneous raw daily bars.

![TCS historical price case](10-data-missing-tcs-2025-04-10.png)

## What was identified

The company earnings date was checked against a primary company/exchange document or a captured rendering of its official page. Original live dissemination/receipt time is unverified; the research clock uses the announcement date at 23:59:59 IST and starts with the next observed session.

## The unresolved field

Audit session: **2025-04-30**. Reason: **`INTRADAY_TRIGGER_STOP_SEQUENCE_UNRESOLVED`**.

The one-session one-minute request returned **HTTP 422**. Provider response: historical one-minute data for that date is outside its available thirty-day window. [Requested source](https://query1.finance.yahoo.com/v8/finance/chart/TCS.NS?period1=1745971200&period2=1746057600&interval=1m&events=div%2Csplits). The exact response is archived by hash in the database release.

The actual daily candle opened at ₹3,472.00, reached ₹3,509.90 and ₹3,366.00, and closed at ₹3,453.70. A hypothetical trigger at ₹3,498.49 and stop at ₹3,401.59 were both touched. The opening price lies between those levels. Daily OHLC cannot determine which came first.

**This is an intraday feasibility example, not a qualified trade under the daily baseline.** The corresponding daily earnings event may fail that baseline's response gate. It is retained to demonstrate a real chronology gap.

Outcome: **UNKNOWN**. No trade, fill, P&L or R is assigned in the data-audit run. A licensed historical intraday source may resolve this gap; the failed provider request does not establish that the data is unavailable everywhere.

## Evidence and interpretation

- [Frozen release](../data/pilot-5347e7dc0a9eae1dca21.json)
- [Database](../data/delayed_ep.sqlite)
- [Complete rules and limitations](../pilot-profile.json)
- [Replay and stored case queries](../06-running-the-pilot.md)

The ten displayed examples were selected using their outcomes/quality states. They explain mechanics and failure modes; they cannot estimate a win rate or establish which criteria work generally.
