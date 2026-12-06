# 01 · TRENT · WINNER

[Casebook index](../05-pilot-casebook.md). Earnings announcement date: **2023-08-09**. [Primary source](https://docs.trent-tata.com/TrentLimited/Financial%20Results/2023-24/Q1/Press%20Release%20and%20Investor%20Presentation%20-%20Q1%20FY%202024.pdf).

Database case ID: `pilot-5347e7dc0a9eae1dca21-V04_PILOT_POST_EARNINGS_CONTINUATION-run-TRENT-2023-08-09`. Case kind: `DAILY_REPLAY`. Source price basis: NSE contemporaneous raw daily bars.

![TRENT historical price case](01-winner-trent-2023-08-09.png)

## What was identified

The company earnings date was checked against a primary company/exchange document or a captured rendering of its official page. Original live dissemination/receipt time is unverified; the research clock uses the announcement date at 23:59:59 IST and starts with the next observed session.

The next-session close return was **+6.02%**, and its opening gap versus the preceding close was **+1.24%**. This is the pilot's price-response gate; financial quality, surprise and institutional participation were not inferred from the chart.

The rule reviewed 1 three-session bases with at most 10% high/low depth. Entry required a later completed close above the preceding base high during response offsets 4–15.

## Entry and stop

| Field | Recorded value |
|---|---|
| Confirmation | 2023-08-17 |
| Entry review session | 2023-08-18 |
| Proposed entry proxy | ₹1,981.18 |
| Maximum fill | ₹1,994.55 |
| Initial stop | ₹1,858.29 |
| Base dates | 2023-08-11, 2023-08-14, 2023-08-16 |

The opening print is reviewed before the simulated order decision. The proxy fill is that open plus 10 basis points. The exact later quoted fill, queue position and continuous sellability have not been verified.

## Management and result

| Field | Simulated result |
|---|---|
| Entry / exit dates | 2023-08-18 → 2023-08-28 |
| Entry / exit proxy | ₹1,981.18 → ₹1,996.00 |
| Shares | 4 |
| Fixed initial gross risk | ₹491.56 |
| Cash dividend receivable | ₹0.00 |
| Charge proxy | ₹56.82 |
| Net P&L after declared proxy | ₹2.47 |
| Net R | +0.0050R |
| Exit reason | `STOP_BAR_MODEL` |
| Same fills with charge proxy doubled | ₹-54.34 |

The stop can only rise. After three completed holding sessions, it follows the lowest low of the last three completed sessions, with the change active in the next session. Adds and retries are disabled. The maximum hold is 15 completed sessions, followed by an opening-price exit proxy.

**Fragile positive:** this example is barely positive under the baseline assumptions and turns negative when the charge proxy doubles. It should not be presented as a robust successful setup.

The charge model is an illustrative 20 basis points per side plus ₹25 on exit; it is not a certified historical tariff. R uses the initial gross structural risk. This is a hypothetical historical replay, not an actual broker trade.

## Evidence and interpretation

- [Frozen release](../data/pilot-5347e7dc0a9eae1dca21.json)
- [Database](../data/delayed_ep.sqlite)
- [Complete rules and limitations](../pilot-profile.json)
- [Replay and stored case queries](../06-running-the-pilot.md)

The ten displayed examples were selected using their outcomes/quality states. They explain mechanics and failure modes; they cannot estimate a win rate or establish which criteria work generally.
