## 34. Profit-taking, trailing, and final exits

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The objective set before entry decides the exit, and the sources give no profit targets. Velocity trails tight to cost on Day 0. Hybrid and magnitude keep the original stop and take no partials, then trail under reclaimed pullbacks. Partial sales appear only as hedges around a core or to free capital.

**Q545. Is the exit objective a fixed reward multiple, partial realisation plus a runner, or a trail for a large trend?**
*Taught + Your call.* None of the taught styles uses a fixed multiple.
- **Velocity:** trail to the 1-min swing low, then under the breakout bar, then to cost, ending flat or at cost (MC P4-R49–R52, P6-R15, P6-R16).
- **Hybrid or magnitude:** keep the original stop, take no partials and carry the trade (MC P4-R54, P5-R24, P6-R26).
- **Anurag's edge:** many breakeven trades plus 10–15% big winners (DD P5-R18).

Partial sales appear only as hedges around a 50%–2/3 core (DD P3-R49). Pick one style before entry (MC P5-R20).

**Q546. What evidence supports that exit style for each EP subtype and market regime?**
*Taught + Default (test).* Little. Anurag's record per 100 EP trades: 30–40 losers (10–15 of them full −1R), 40–50 near breakeven and 10–15 big winners (DD P5-R18). About 80% of earnings gap-ups fail (DD P4-R31). Tight stops catch roughly half the stocks that worked (MC P6-R23), and velocity missed DCB, the season's best stock (MC P6-R22). The sources don't split results by subtype or regime. Default (test): run three exits on the same entries for each variant (Day-0 gap, follow-through, failure reset) and regime:
- velocity;
- a breakeven trail at 1R;
- the original stop plus a 10-day-MA trail.

Keep the exit with the best net expectancy over at least 50 trades per cell.

**Q547. What initial R denominator remains fixed when partial exits and stop adjustments occur?**
*Default (test).* Freeze R at entry: R = (entry − initial stop) × initial shares, plus estimated charges. Each add gets its own R (Q528), but the trade result is also expressed in the core's initial R. Anurag uses this framing when he calls a 12.5% gain on a 1.5% stop ≈8.5R (DD P4-R8). Never recompute R from a raised stop. A breakeven exit is 0R, even if Anurag counts it as "many times a win" psychologically (DD P4-R35).

**Q548. When are partial profits taken, and what fraction of the original position is sold?**
*Taught (conflict) + Default (test).* The sources conflict:
- MC: on a magnitude trade, take no partials (MC P4-R54).
- DD: on a Day-1 breakdown while extended, Anurag sells part as a hedge and keeps a 50%–2/3 core, buying back near the sell price (DD P3-R48, P3-R49, P4-R1–R9). He also trims for opportunity cost, e.g. Bandhan cut by a third to pyramid Thermax (DD P2-R21).
- Stockbee's 2010 replies describe four exit portions aiming at 20%+ (SB-EP2010-R6).
- Qullamaggie sells a third to a half after 3–5 days on breakouts. That rule shouldn't be copied into EPs unexamined (Q-SETUPS2021-R5, R8).

Default (test): no profit-taking partials. Allow hedge trims of a third to a half, each with a resting buyback.

**Q549. Does taking early partials improve psychological execution while reducing the strategy's rare large winners?**
*Inferred.* Probably both. Three to six of 30–40 yearly trades make the year (DD P5-R20), so shrinking the big winners cuts expectancy directly. On the other side, Anurag engineered a 70–80% win rate because low win rates put him in a negative loop (DD P4-R32, P4-R33). He also accepts trading for well-being (DD P5-R29). Chirag: pick the "devil" you can live with (DD P4-R17). Test it: compare the R of your top 10% of trades with and without the partial.

**Q550. What is the expected distribution of gains surrendered between the maximum favourable price and the actual exit?**
*Default (test).* The sources don't measure it. For each winner, compute:
- giveback % = (MFE price − exit price) ÷ (MFE price − entry);
- giveback in R = (MFE price − exit price) ÷ initial risk per share.

Report the median and 75th percentile by exit style, from at least 30 closed winners per style. Hypothesis to test: velocity gives back little R but surrenders the trend, while a 10-day-MA trail gives back 1–2 ADRs. Anurag's 8.5R open-profit example shows why giveback matters (DD P4-R8).

**Q551. Which trailing reference is used: swing lows, a moving average, volatility, elapsed time, or another defined level?**
*Taught.* The sources use structure, and no ATR or time trail is taught.
- **Day 0 on the 1-min chart:** the latest swing low after a new high, then the breakout bar's low, then cost-plus (MC P4-R49, P4-R51, P4-R52). An alternative: below the breakout bar until the high of the red bar after it is cleared, then breakeven (MC P6-R15, P6-R16).
- **Refined:** trail just under a pullback once it is reclaimed, not to cost (MC P7-R16, P7-R20).
- **Chirag:** breakeven at 1R, with the level found by testing 1R–3R (DD P4-R16, P4-R20).
- **Daily:** the 10 MA is where Anurag adds (MC P6-R33). Qullamaggie trails breakouts on the 10/20-day MA (Q-SETUPS2021-R5).

These conflict: "no capital at risk by 11:00" (MC P6-R20) pulls against BDL being stopped after an early move to cost (MC P7-R19).

**Q552. Is the trailing exit based on an intraday breach or a closing-price condition?**
*Taught + Default (test).* On Day 0, it is an intraday breach of 1-min levels, placed as a live stop (MC P4-R49, DD P5-R13), without hyper-precise trigger prices (MC P4-R50). The sources don't say whether the daily-level stops are intraday or closing. Waaree RTL's ₹1,178 gap-low stop "would have been hit on Day 3" during the session (MC P5-R35). Default (test): use intraday stops on Days 0–2. From Day 3, exit on a daily close below the 10-day MA or the last reclaimed pullback low, with a hard intraday stop 1 ADR below that level.

**Q553. How does a daily-close exit handle the gap risk between the decision and next executable session?**
*India fact + Default (test).* A close-based rule judged at 15:30 can't be acted on until later. NSE's post-close session (15:40–16:00) trades at the closing price, if your broker supports it. After-market orders execute at the next open, which carries the overnight gap. Default (test): check the condition at 15:20 IST and exit in the last ten minutes if it holds. Log the difference between the 15:20 price and the close to measure the cost of deciding early.

**Q554. What distinguishes healthy consolidation from deterioration that warrants closing the runner?**
*Taught.* Healthy consolidation looks like this:
- two good bars with no selling or exhaustion, only small profit booking (MC P6-R30);
- a Day-2 cool-off, then strong Days 3–5 (MC P6-R32);
- holding up while the market corrects, with holders at 15–20% profit not selling (MC P6-R36, P6-R37).

Deterioration looks like this:
- no demand push after Day 1, i.e. stagnation rather than absorption (MC P6-R31);
- volume without a price rise (DD P3-R13);
- a failed pullback, or a lost trail level (DD P5-R11, P5-R15).

Waaree RTL's Day-3 full reversal, followed by Day 4's highest close, shows that a reversal is not always the end (MC P5-R31).

**Q555. How are climax behaviour, accelerating extension, heavy-volume reversal, and failed continuation assessed objectively?**
*Taught + Default (test).* What the sources teach:
- After 2–3 big bars, the stock is in the "extension category" and a pullback is due (MC P6-R29).
- Measure extension against ADR (MC P7-R10).
- Temporary extension is normal in EPs (DD P4-R13).
- Volume counts only as a contra signal (DD P3-R8, P3-R13).

Default (test) definitions:
- **Extension:** close more than 3 ADRs above the 10-day MA.
- **Climax:** three or more consecutive up days, the last with a range of at least 2× ADR.
- **Heavy-volume reversal:** after extension, a day that closes in the bottom quarter of its range on at least 2× the 20-day average volume.
- **Failed continuation:** a close back below the last flag low.

Hedge a third on a climax. Close the runner on a reversal plus a failed continuation.

**Q556. What exit applies when a price target is reached but new information strengthens the longer-term thesis?**
*Inferred.* The sources set no price targets, so nothing forces an exit. New information is handled by retesting the thesis at each result (DD P2-R1–R3). Once results confirm the thesis, later reactions come immediately (DD P2-R4). Persistent winners like Trent give the biggest pyramids (DD P2-R8). So keep the runner on its structural trail, and treat the new event as a possible add trigger under the topic 32 rules. Bonde separates exits for failure from exits for reaching the objective (SB-SYSTEM2014-R5).

**Q557. What time exit applies when the position remains valid but produces insufficient progress?**
*Taught + Your call + Default (test).* The sources teach no fixed time stop. Anurag's answer to stuck capital is to decide by your objective: if you need churn, prefer stocks in absolute momentum (DD P2-R18). Beware survivor bias: Trent and BSoft are the winners among "99 other charts" (DD P2-R19). He trims for opportunity cost (DD P2-R21), yet he regrets selling BSoft (DD P2-R29). On Day 0 the rule is no capital at risk by ~11:00 (MC P6-R20). Default (test): if the stop isn't above cost and the trade is under +1R after 10 sessions, exit or cut to the core. Review the rule after 30 trades.

**Q558. Can the trader exit early because a better opportunity exists, and how is the opportunity comparison documented?**
*Taught + Default (test).* Yes. Trimming purely for opportunity cost is valid; Anurag cut Bandhan by a third to pyramid Thermax. It is part rule, part discretion (DD P2-R21, P5-R27). In review, ask the process question: "Could I have identified a slowdown in the momentum… and prioritised my capital somewhere else?" (DD P2-R26). Default (test): before switching, record:
- both names and the reason for the switch;
- the outgoing position's R and the state of its structure;
- the incoming trigger and its R;
- the time.

Score both legs after 10 and 20 sessions.

**Q559. What would justify an exit override, and what prevents the same discretion from becoming inconsistent profit-taking?**
*Taught + Default (test).* The sources accept three overrides:
- well-being: "this doesn't feel right" (DD P5-R29);
- a trader, but not a fund manager, exiting on a Day-3 reversal (MC P5-R34);
- Chirag's narrow discretionary band around his 1R rule (DD P4-R29).

The guardrails: decide the objective before entry and don't switch mid-trade (MC P5-R25). "Half-ass conviction" is where systems break (MC P5-R33). Default (test): pre-write the allowed override reasons. Log each override with time and reason before the outcome is known, and keep overrides under 1 in 5 exits. Every 20 overrides, compare them with what the rule would have done.

**Q560. How is exit quality evaluated across many trades without assuming the best possible historical selling price was attainable?**
*Default (test).* Compare actual exits with rule exits that were executable at the time, e.g. the next bar's open after the rule fired, never the MFE high. Track three numbers per style over at least 30 exits:
- exit R minus rule R;
- slippage against the trigger;
- giveback (Q550).

Judge each decision on what was visible then (MC P7-R18). Don't grade trailing in hindsight: if the stock had risen, the question would have been "why did you trail so early?" (DD P5-R21).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** selected exit model, realised/remaining shares, official close availability, costs, and next executable phase.
- **Decision:** A close-below-MA exit becomes known only after the required close is confirmed. Do not book a guaranteed fill at that same already-known price.
- **Acceptance check:** Declare next-session execution versus a pre-close auction participation model and simulate both fairly. Partial exits must retain the original denominator and correct residual risk.
