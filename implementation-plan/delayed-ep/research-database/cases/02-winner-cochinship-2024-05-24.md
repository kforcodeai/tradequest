# 02 · COCHINSHIP · WINNER

[Casebook index](../05-pilot-casebook.md). Earnings announcement date: **2024-05-24**. [Primary source](https://nsearchives.nseindia.com/corporate/SE_Intimation_24052024170303.pdf).

Database case ID: `pilot-5347e7dc0a9eae1dca21-V04_PILOT_POST_EARNINGS_CONTINUATION-run-COCHINSHIP-2024-05-24`. Case kind: `DAILY_REPLAY`. Source price basis: NSE contemporaneous raw daily bars.

![COCHINSHIP historical price case](02-winner-cochinship-2024-05-24.png)

## What was identified

The company earnings date was checked against a primary company/exchange document or a captured rendering of its official page. Original live dissemination/receipt time is unverified; the research clock uses the announcement date at 23:59:59 IST and starts with the next observed session.

The next-session close return was **+3.06%**, and its opening gap versus the preceding close was **+9.80%**. This is the pilot's price-response gate; financial quality, surprise and institutional participation were not inferred from the chart.

The rule reviewed 2 three-session bases with at most 10% high/low depth. Entry required a later completed close above the preceding base high during response offsets 4–15.

## Entry and stop

| Field | Recorded value |
|---|---|
| Confirmation | 2024-06-13 |
| Entry review session | 2024-06-14 |
| Proposed entry proxy | ₹2,022.02 |
| Maximum fill | ₹2,026.87 |
| Initial stop | ₹1,878.12 |
| Base dates | 2024-06-10, 2024-06-11, 2024-06-12 |

The opening print is reviewed before the simulated order decision. The proxy fill is that open plus 10 basis points. The exact later quoted fill, queue position and continuous sellability have not been verified.

## Management and result

| Field | Simulated result |
|---|---|
| Entry / exit dates | 2024-06-14 → 2024-06-21 |
| Entry / exit proxy | ₹2,022.02 → ₹2,128.09 |
| Shares | 3 |
| Fixed initial gross risk | ₹431.70 |
| Cash dividend receivable | ₹0.00 |
| Charge proxy | ₹49.90 |
| Net P&L after declared proxy | ₹268.30 |
| Net R | +0.6215R |
| Exit reason | `STOP_BAR_MODEL` |
| Same fills with charge proxy doubled | ₹218.40 |

The stop can only rise. After three completed holding sessions, it follows the lowest low of the last three completed sessions, with the change active in the next session. Adds and retries are disabled. The maximum hold is 15 completed sessions, followed by an opening-price exit proxy.

The charge model is an illustrative 20 basis points per side plus ₹25 on exit; it is not a certified historical tariff. R uses the initial gross structural risk. This is a hypothetical historical replay, not an actual broker trade.

## Evidence and interpretation

- [Frozen release](../data/pilot-5347e7dc0a9eae1dca21.json)
- [Database](../data/delayed_ep.sqlite)
- [Complete rules and limitations](../pilot-profile.json)
- [Replay and stored case queries](../06-running-the-pilot.md)

The ten displayed examples were selected using their outcomes/quality states. They explain mechanics and failure modes; they cannot estimate a win rate or establish which criteria work generally.
