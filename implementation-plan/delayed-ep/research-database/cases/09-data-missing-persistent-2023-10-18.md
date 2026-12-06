# 09 · PERSISTENT · DATA_MISSING

[Casebook index](../05-pilot-casebook.md). Earnings announcement date: **2023-10-18**. [Primary source](https://www.persistent.com/wp-content/uploads/2023/10/press-release-q2fy24.pdf).

Database case ID: `pilot-5347e7dc0a9eae1dca21-DATA_QUALIFICATION-run-PERSISTENT-2023-10-18`. Case kind: `DATA_AUDIT`. Source price basis: NSE contemporaneous raw daily bars.

![PERSISTENT historical price case](09-data-missing-persistent-2023-10-18.png)

## What was identified

The company earnings date was checked against a primary company/exchange document or a captured rendering of its official page. Original live dissemination/receipt time is unverified; the research clock uses the announcement date at 23:59:59 IST and starts with the next observed session.

## The unresolved field

Audit session: **2023-11-07**. Reason: **`INTRADAY_STOP_EXECUTION_NOT_VERIFIED`**.

The one-session one-minute request returned **HTTP 422**. Provider response: historical one-minute data for that date is outside its available thirty-day window. [Requested source](https://query1.finance.yahoo.com/v8/finance/chart/PERSISTENT.NS?period1=1699315200&period2=1699401600&interval=1m&events=div%2Csplits). The exact response is archived by hash in the database release.

Daily prices permit a bar-based replay of this episode, but they do not independently verify the post-open or stop execution. This stricter audit records the actual intraday coverage gap. It does not substitute a daily simulator result for verified execution.

Outcome: **UNKNOWN**. No trade, fill, P&L or R is assigned in the data-audit run. A licensed historical intraday source may resolve this gap; the failed provider request does not establish that the data is unavailable everywhere.

## Evidence and interpretation

- [Frozen release](../data/pilot-5347e7dc0a9eae1dca21.json)
- [Database](../data/delayed_ep.sqlite)
- [Complete rules and limitations](../pilot-profile.json)
- [Replay and stored case queries](../06-running-the-pilot.md)

The ten displayed examples were selected using their outcomes/quality states. They explain mechanics and failure modes; they cannot estimate a win rate or establish which criteria work generally.
