## 13. Stock volatility, relative strength, and available movement

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Use the stock's own pre-event range (ADR or ATR) to judge the gap, the chase and the stop, never as a profit target; the masterclass speakers deliberately keep Day-0 stops at 2% or less with no buffer, tighter than Qullamaggie's session-low stop of up to 1–1.5 ATR, and the videos use no relative-strength line.

**Q209. How are average daily range and average true range defined, and how do their treatments of overnight gaps differ?**
*Taught (concept) + Default (test).* The masterclass uses ADR without defining it (MC P7-R10, P7-R30); Qullamaggie caps the stop at about 1–1.5 ordinary daily ranges or ATRs (Q-EP2021-R3). Default: ADR20% = 100 × (mean of High ÷ Low over 20 sessions − 1), which ignores gaps. ATR14% = Wilder's ATR of true range ÷ close; true range uses the previous close, so it includes overnight gaps. In gappy small caps ATR exceeds ADR. Use ADR to fit intraday stops and ATR to judge overnight risk.

**Q210. What stock-volatility lookbacks are used, and are they calculated using only pre-event data for selection?**
*Default (test).* For selection, use ADR20 and ATR14, plus ADR60 as a stability check, all calculated through the last close before Day 0. Using any Day-0 bar in selection is look-ahead. Drop the previous results-day bar from ADR60 if its range is more than 3× the median range (Q222).

**Q211. Is today's gap ordinary or exceptional relative to the stock's normal movement?**
*Taught + Default (test).* The qualifier is a gap of ≥3% from the prior close (MC P1-R7, P4-R27), with a working band of 3–10% (MC P6-R45). Anurag: a gap in a heavily tracked large cap signals a bigger surprise than one in a small cap (MC P5-R44). Default: divide gap% by ADR20%. Below 1 = ordinary for this stock, even at 3%; 1–3 = exceptional; above 3 = check for over-extension (Thyrocare's ~16% gap; MC P6-R1). Also compare it with the stock's 1-year 95th-percentile absolute gap.

**Q212. How much has the stock already travelled from the prior close and from the open before entry?**
*Taught + Default (test).* Skip a stock when its prior move and first-candle move are large relative to its ADR (MC P7-R10). Pyramid only with room left in the day: 8–9% up leaves ~11–12% (MC P4-R44). Default: log (open − prior close) and (planned entry − open), both in % and in ADR20 units. Skip a Day-0 entry if the entry is more than 1 ADR above the open or more than 3 ADR above the prior close, or if the gap exceeds 10–12% (MC P6-R45).

**Q213. How is that movement compared with typical range without assuming that a historical average caps today's move?**
*Taught + Inferred.* EPs get temporarily extended as a normal trait (DD P4-R13); an event brings linearity and liquidity (MC P5-R40); the best winners go up at once with near-zero MAE (DD P5-R10). So ADR multiples decide only whether an entry is a chase and whether the stop fits. Never take profit because "the ADR is used up"; exits come from stops and structure, e.g. trailing under a reclaimed pullback (MC P7-R16, P7-R20).

**Q214. Is the proposed stop tighter than the stock's normal short-term noise?**
*Taught (conflict) + Default (test).* Yes, by design. Anurag: 2% or lower, no buffer for low-ADR stocks, because "a tight stop is a function of a tight entry" (MC P7-R29, P7-R30); never the day's low, which is 4–6% away (DD P5-R6); anchor on the breakout-bar low (DD P5-R9). The cost is more shake-outs (MC P6-R23, DD P4-R33). Contrast: Qullamaggie uses the session low, within ~1–1.5 ATR (Q-EP2021-R3), and Bonde normally the event-day low (SB-FLOW2014-R5). Default: log every stop's width in ADR units to measure what the shake-outs cost you.

**Q215. Does the stock have enough expected movement to justify the stop width and transaction costs?**
*Default (test).* Two checks. First, costs plus expected slippage ≤10% of 1R, e.g. ≤0.2% on a 2% stop; take costs from your contract notes, not assumptions. Second, ADR20 ≥ the stop %, so the stock can move 1R on a normal day. Anurag's edge rests on many breakeven trades plus the 10–15% of trades that become big winners (DD P5-R18), so a stock that can't plausibly move 5R (10% on a 2% stop) within 10–20 sessions doesn't deserve a Day-0 slot.

**Q216. What defines excessive extension from the entry trigger, VWAP, or selected moving average?**
*Taught + Default (test).* Taught: extended relative to ADR = skip (MC P7-R10); a clearly extended stock needs a long consolidation, not just a pullback (MC P7-R11); after 2–3 big bars expect a cool-off (MC P6-R29); avoid a stock approaching its EMA from far away (MC P3-R38); "missed is missed" (MC P5-R28). Default: intraday, don't chase more than 0.5% (a quarter of a 2% stop) above the trigger, or more than 1 ADR above VWAP. On the daily chart, no follow-through entry when the close is more than 3 ATR above the 10-DMA.

**Q217. How is relative strength measured against the relevant index over multiple horizons?**
*Default (test).* The videos use no RS line. Qullamaggie ranks breakout candidates, not EPs, by 1-, 3- and 6-month performance (Q-SETUPS2021-R3). Default: RS line = stock close ÷ benchmark close (NIFTY Smallcap 250, Midcap 150 or NIFTY 50, by size). Log the excess return over 21, 63 and 126 sessions and whether the RS line is at a 63-session high. Use RS for ranking only, until tested (Q224).

**Q218. Is the relative-strength line improving before the event, breaking out with it, or still deteriorating?**
*Inferred + Default (test).* The neglect preference implies an RS line that is flat to gently rising over the ~20 pre-event sessions, a mild change of character (MC P3-R27), not rising steeply (MC P3-R32) or falling hard (MC P3-R29). Default classes on the 20-session RS slope: surging (above +10%), improving (+2% to +10%), flat (−2% to +2%), deteriorating (below −2%). Day-0 preference: improving or flat. An RS line breaking to a 63-session high on Day 0 is a plus.

**Q219. Is relative strength due to genuine resilience or simply a falling benchmark?**
*Taught + Default (test).* Anurag's test of conviction is absolute, not relative: the stock holds up or rises while the market corrects, and holders at 15–20% profit don't sell (Ixigo; MC P6-R36, P6-R37). Default: count RS as resilience only if the stock's own return over the window is ≥0, or it stayed above its 50-DMA, while the benchmark fell ≥3%. A stock that fell 5% while the index fell 10% is not resilient.

**Q220. How does the candidate compare with other stocks reacting to the same catalyst or theme?**
*Taught + Default (test).* Check peers the same day for the same factors (Dodla → Parag, Hatsun; DD P3-R41). A sector's sequence can supply a bias (PSU banks; MC P5-R16), and a fresh EP can revive a stalled sector (Mazagon after Cochin; DD P3-R44). Default ranking within the group: own catalyst first, then gap ÷ ADR20, then holding above the opening range through the first 15 minutes, then the neglect score. Prefer the stock with its own numbers over a sympathy mover.

**Q221. Do low-volatility large caps require different entry and management rules from volatile smaller companies?**
*Taught + India fact.* Yes. Anurag fits the stop to the stock within a mental "bracket" (MC P6-R5): 2% can be overkill on a large cap (MC P6-R6), and Persistent needed only about 1.5% (MC P7-R29); very high-priced stocks (about ₹30,000) get rupee stops (MC P6-R7); low-ADR names get no buffer (MC P7-R30). Tighter stops mean bigger size (MC P6-R10), which the stock's turnover must support. India fact: non-F&O stocks have fixed 2/5/10/20% price bands while F&O stocks have dynamic bands, so a small cap's move, and your exit, can be capped intraday.

**Q222. How are one-off spikes prevented from dominating the volatility estimate?**
*Default (test).* Compute the 20-session median daily range alongside ADR20; if ADR20 exceeds 1.5× the median, use the median. Leave the last results-day bar and any corporate-action bar out of the lookback, or cap each bar's range at the 95th percentile of the last 250 sessions. Cross-check against ADR60.

**Q223. Can a stock's volatility regime change after the EP, and how does management adapt without hindsight?**
*Taught + Default (test).* Yes: an event brings liquidity and linearity (MC P5-R40), temporary extension is normal (DD P4-R13), and after 2–3 big bars a cool-off is due (MC P6-R29); the approach to the ATH also changes management (MC P6-R50). Default: keep the Day-0 stop and size as planned. From Day 5, compute ADR10 from post-event bars only, and use it to size pyramid adds and follow-through stops. Trail on structure, raising the stop only after a pullback is reclaimed (MC P7-R16, P7-R20), not on the old ADR.

**Q224. Which stock-volatility and relative-strength filters add independent value after liquidity and price structure are considered?**
*Default (test).* The sources can't say. Fit a base model of 20-session R on liquidity (turnover), structure (the Q146 class) and gap size. Then add gap ÷ ADR, pre-event ADR and RS slope one at a time. Keep a filter only if it improves out-of-sample expectancy, or cuts failures across the full set of failed EPs rather than cherry-picked winners (DD P3-R17, P3-R19). Aim for ≥300 events and report each change with a 90% interval.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** gap, movement from open, pre-event returns, ATR/ADR, and benchmark-relative returns on stated horizons.
- **Decision:** Store each extension measure separately. Adding overlapping price returns or comparing rupee ATR with a percentage stop creates false rejection rules.
- **Acceptance check:** Do not interpret an average historical range as a hard ceiling. New listings need explicit short-history handling instead of automatically passing missing long-window metrics.
