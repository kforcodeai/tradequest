# 03 · PERSISTENT · LOSER

[Casebook index](../05-pilot-casebook.md). Earnings announcement date: **2023-01-18**. [Primary source](https://www.persistent.com/wp-content/uploads/2023/01/press-release-q3fy23.pdf).

Database case ID: `pilot-5347e7dc0a9eae1dca21-V04_PILOT_POST_EARNINGS_CONTINUATION-run-PERSISTENT-2023-01-18`. Case kind: `DAILY_REPLAY`. Source price basis: NSE contemporaneous raw daily bars.

![PERSISTENT historical price case](03-loser-persistent-2023-01-18.png)

## What was identified

The company earnings date was checked against a primary company/exchange document or a captured rendering of its official page. Original live dissemination/receipt time is unverified; the research clock uses the announcement date at 23:59:59 IST and starts with the next observed session.

The next-session close return was **+7.54%**, and its opening gap versus the preceding close was **-0.24%**. This is the pilot's price-response gate; financial quality, surprise and institutional participation were not inferred from the chart.

The rule reviewed 5 three-session bases with at most 10% high/low depth. Entry required a later completed close above the preceding base high during response offsets 4–15.

## Entry and stop

| Field | Recorded value |
|---|---|
| Confirmation | 2023-02-02 |
| Entry review session | 2023-02-03 |
| Proposed entry proxy | ₹4,844.84 |
| Maximum fill | ₹4,872.64 |
| Initial stop | ₹4,508.04 |
| Base dates | 2023-01-30, 2023-01-31, 2023-02-01 |

The opening print is reviewed before the simulated order decision. The proxy fill is that open plus 10 basis points. The exact later quoted fill, queue position and continuous sellability have not been verified.

## Management and result

| Field | Simulated result |
|---|---|
| Entry / exit dates | 2023-02-03 → 2023-02-13 |
| Entry / exit proxy | ₹4,844.84 → ₹4,770.44 |
| Shares | 1 |
| Fixed initial gross risk | ₹336.80 |
| Cash dividend receivable | ₹0.00 |
| Charge proxy | ₹44.23 |
| Net P&L after declared proxy | ₹-118.63 |
| Net R | -0.3522R |
| Exit reason | `STOP_BAR_MODEL` |
| Same fills with charge proxy doubled | ₹-162.86 |

The stop can only rise. After three completed holding sessions, it follows the lowest low of the last three completed sessions, with the change active in the next session. Adds and retries are disabled. The maximum hold is 15 completed sessions, followed by an opening-price exit proxy.

The charge model is an illustrative 20 basis points per side plus ₹25 on exit; it is not a certified historical tariff. R uses the initial gross structural risk. This is a hypothetical historical replay, not an actual broker trade.

## Evidence and interpretation

- [Frozen release](../data/pilot-5347e7dc0a9eae1dca21.json)
- [Database](../data/delayed_ep.sqlite)
- [Complete rules and limitations](../pilot-profile.json)
- [Replay and stored case queries](../06-running-the-pilot.md)

The ten displayed examples were selected using their outcomes/quality states. They explain mechanics and failure modes; they cannot estimate a win rate or establish which criteria work generally.
