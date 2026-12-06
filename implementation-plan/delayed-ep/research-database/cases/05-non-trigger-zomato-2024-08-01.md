# 05 · ZOMATO · NON_TRIGGER

[Casebook index](../05-pilot-casebook.md). Earnings announcement date: **2024-08-01**. [Primary source](https://b.zmtcdn.com/investor-relations/ea5e8afdd60798d4e7da186a5f2bcd2a_1722506180.pdf).

Database case ID: `pilot-5347e7dc0a9eae1dca21-V04_PILOT_POST_EARNINGS_CONTINUATION-run-ZOMATO-2024-08-01`. Case kind: `DAILY_REPLAY`. Source price basis: NSE contemporaneous raw daily bars.

![ZOMATO historical price case](05-non-trigger-zomato-2024-08-01.png)

## What was identified

The company earnings date was checked against a primary company/exchange document or a captured rendering of its official page. Original live dissemination/receipt time is unverified; the research clock uses the announcement date at 23:59:59 IST and starts with the next observed session.

The next-session close return was **+12.07%**, and its opening gap versus the preceding close was **+4.45%**. This is the pilot's price-response gate; financial quality, surprise and institutional participation were not inferred from the chart.

The rule reviewed 10 three-session bases with at most 10% high/low depth. Entry required a later completed close above the preceding base high during response offsets 4–15.

## Entry and stop

| Field | Recorded value |
|---|---|
| Confirmation | None within expiry |
| Entry review session | None |
| Proposed entry proxy | — |
| Maximum fill | — |
| Initial stop | — |
| Base dates | No confirmed base |

The opening print is reviewed before the simulated order decision. The proxy fill is that open plus 10 basis points. The exact later quoted fill, queue position and continuous sellability have not been verified.

## Why no position was opened

Reason: **`NO_CLOSE_CONFIRMATION_BEFORE_EXPIRY`**. The entry window ended on **2024-08-26**. The setup never produced the selected completed-close confirmation during that window.

A later rally, a different trigger or an intraday high does not create a fill under this version. This event remains in the denominator with no trade P&L.

## Evidence and interpretation

- [Frozen release](../data/pilot-5347e7dc0a9eae1dca21.json)
- [Database](../data/delayed_ep.sqlite)
- [Complete rules and limitations](../pilot-profile.json)
- [Replay and stored case queries](../06-running-the-pilot.md)

The ten displayed examples were selected using their outcomes/quality states. They explain mechanics and failure modes; they cannot estimate a win rate or establish which criteria work generally.
