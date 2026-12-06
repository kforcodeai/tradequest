# 08 · PERSISTENT · BLOCKED

[Casebook index](../05-pilot-casebook.md). Earnings announcement date: **2024-10-22**. [Primary source](https://www.persistent.com/wp-content/uploads/2024/10/press-release-q2fy25.pdf).

Database case ID: `pilot-5347e7dc0a9eae1dca21-V04_PILOT_POST_EARNINGS_CONTINUATION-run-PERSISTENT-2024-10-22`. Case kind: `DAILY_REPLAY`. Source price basis: NSE contemporaneous raw daily bars.

![PERSISTENT historical price case](08-blocked-persistent-2024-10-22.png)

## What was identified

The company earnings date was checked against a primary company/exchange document or a captured rendering of its official page. Original live dissemination/receipt time is unverified; the research clock uses the announcement date at 23:59:59 IST and starts with the next observed session.

The next-session close return was **+10.87%**, and its opening gap versus the preceding close was **+0.99%**. This is the pilot's price-response gate; financial quality, surprise and institutional participation were not inferred from the chart.

The rule reviewed 7 three-session bases with at most 10% high/low depth. Entry required a later completed close above the preceding base high during response offsets 4–15.

## Entry and stop

| Field | Recorded value |
|---|---|
| Confirmation | 2024-11-06 |
| Entry review session | 2024-11-07 |
| Proposed entry proxy | ₹5,760.75 |
| Maximum fill | ₹5,774.83 |
| Initial stop | ₹5,292.70 |
| Base dates | 2024-11-01, 2024-11-04, 2024-11-05 |

The opening print is reviewed before the simulated order decision. The proxy fill is that open plus 10 basis points. The exact later quoted fill, queue position and continuous sellability have not been verified.

## Why no position was opened

Reason: **`STRUCTURAL_STOP_WIDTH_OR_INVALIDATION`**. Proposed structural width was **8.12%**, versus the pilot's 8% ceiling. The fill proxy must also remain within 1% above the confirmation close.

This is a reproducible research-policy rejection. There is no evidence that a real broker order or exchange queue rejected an order. No P&L, initial-risk multiple or fabricated fill is assigned.

## Evidence and interpretation

- [Frozen release](../data/pilot-5347e7dc0a9eae1dca21.json)
- [Database](../data/delayed_ep.sqlite)
- [Complete rules and limitations](../pilot-profile.json)
- [Replay and stored case queries](../06-running-the-pilot.md)

The ten displayed examples were selected using their outcomes/quality states. They explain mechanics and failure modes; they cannot estimate a win rate or establish which criteria work generally.
