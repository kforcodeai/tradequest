# 07 · KPITTECH · BLOCKED

[Casebook index](../05-pilot-casebook.md). Earnings announcement date: **2024-01-30**. [Primary source](https://www.kpit.com/news/kpit-q3-fy-24-results/).

Database case ID: `pilot-5347e7dc0a9eae1dca21-V04_PILOT_POST_EARNINGS_CONTINUATION-run-KPITTECH-2024-01-30`. Case kind: `DAILY_REPLAY`. Source price basis: NSE contemporaneous raw daily bars.

![KPITTECH historical price case](07-blocked-kpittech-2024-01-30.png)

## What was identified

The company earnings date was checked against a primary company/exchange document or a captured rendering of its official page. Original live dissemination/receipt time is unverified; the research clock uses the announcement date at 23:59:59 IST and starts with the next observed session.

The next-session close return was **+6.42%**, and its opening gap versus the preceding close was **+2.86%**. This is the pilot's price-response gate; financial quality, surprise and institutional participation were not inferred from the chart.

The rule reviewed 1 three-session bases with at most 10% high/low depth. Entry required a later completed close above the preceding base high during response offsets 4–15.

## Entry and stop

| Field | Recorded value |
|---|---|
| Confirmation | 2024-02-06 |
| Entry review session | 2024-02-07 |
| Proposed entry proxy | ₹1,696.69 |
| Maximum fill | ₹1,691.70 |
| Initial stop | ₹1,514.88 |
| Base dates | 2024-02-01, 2024-02-02, 2024-02-05 |

The opening print is reviewed before the simulated order decision. The proxy fill is that open plus 10 basis points. The exact later quoted fill, queue position and continuous sellability have not been verified.

## Why no position was opened

Reason: **`NEXT_OPEN_EXCEEDS_MAXIMUM_FILL`**. Proposed structural width was **10.72%**, versus the pilot's 8% ceiling. The fill proxy must also remain within 1% above the confirmation close.

This is a reproducible research-policy rejection. There is no evidence that a real broker order or exchange queue rejected an order. No P&L, initial-risk multiple or fabricated fill is assigned.

## Evidence and interpretation

- [Frozen release](../data/pilot-5347e7dc0a9eae1dca21.json)
- [Database](../data/delayed_ep.sqlite)
- [Complete rules and limitations](../pilot-profile.json)
- [Replay and stored case queries](../06-running-the-pilot.md)

The ten displayed examples were selected using their outcomes/quality states. They explain mechanics and failure modes; they cannot estimate a win rate or establish which criteria work generally.
