## 31. Immediate post-entry management and feedback

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

EP feedback is fast. Winners show near-zero adverse movement, and most trades are decided by 9:45–11:00. Manage the first hour by a style chosen before entry: Anurag goes to cost-plus fast, Chirag moves at 1R set from data, and a magnitude trade keeps its original stop. The switch to multi-day management must be defined in advance, never improvised.

**Q497. How soon should the expected response begin for each variant, and how is that expectation measured?**
*Taught + Default (test).* Day-0 gap EPs should respond at once. Feedback arrives by about 9:45–10:00 (DD P4-R34), stop-outs come within the first hour (MC P6-R19), and enthusiasm fades after about 11:00 (P6-R20). Follow-through and conviction come on Days 2–5 (MC P7-R35, P6-R32). Delayed and theme EPs start slowly (DD P2-R13). For each variant, measure the minutes from entry to +1R, and what share of eventual winners were at +1R by 10:00 and by the Day-3 close. Use those percentiles as the time stops in Q505.

**Q498. What maximum adverse movement is normal among historical winners entered by the same trigger?**
*Taught + Default (test).* According to Anurag, the best EPs show near-zero MAE: "winning horses never come back to the gate" (DD P5-R10). A healthy pullback shouldn't reach the day's low (P5-R8). Persistent never revisited cost, and even a 1% stop would have survived (MC P6 ~2:39:06). Default: log MAE in R for every trade. After 50 winners, set the initial stop at the 90th-percentile winner MAE, as long as that is ≤2%. A wider number contradicts the tight-entry premise (MC P7-R29).

**Q499. What early strength is required before the initial stop can be tightened?**
*Taught (sources conflict).* Four positions:
- Shubham: once a green bar breaks the recent high (₹1,243), move the stop under the 1-min swing low (MC P4-R49). At about 1R, move it under the breakout bar (P4-R51).
- Chirag: at 1R, a level set from data (DD P4-R16, P4-R20).
- Anurag: to cost-plus as fast as possible (DD P4-R32).
- Anish: only after a pullback is reclaimed (Ashapura above ₹710), and never while one normal dip could hit it (MC P7-R15, P7-R16).

All agree that raising the stop right after entry is "too early" (MC P4-R41). Choose one style before you enter.

**Q500. Is stop advancement triggered by R gained, a completed pullback, a reclaim, elapsed time, or a combination?**
*Taught + Default (test).* All four triggers appear:
- R gained: Chirag's 1R (DD P4-R16).
- Structure: the breakout-bar low, and a break above the red bar's high (MC P6-R15, P6-R16).
- Reclaim: Anish and Anurag (MC P7-R16, P7-R20).
- Time: no capital at risk by about 11:00 (MC P6-R20).

The 11:00 rule pulls against Part 7's lesson that BDL failed because its stop went to cost too early (MC inconsistencies #9). Default: move the stop at 1R or at a reclaimed pullback, whichever comes first. At 11:00, move to cost only if the trade is at least 1R up.

**Q501. What is gained and lost by moving to entry after one favourable impulse?**
*Taught.* Gained: zero capital risk, a 70–80% win rate instead of 30–40%, and attention freed for other tiles (DD P4-R32, MC P7-R22). Lost: you get shaken out of big winners and catch only about "half the stocks which actually worked" (MC P6-R23). DCB and BDL were scratched before they ran (MC P6-R24, P7-R19), and Waaree RTL was scratched on Day 0 (MC P4 ~1:54:54). Chirag frames it as choosing your devil: size and speed, paid for with breakeven stop-outs (DD P4-R17, P4-R30).

**Q502. How are stop-to-entry decisions evaluated separately for immediate-velocity and longer-holding styles?**
*Taught + Default (test).* Treat them as different trades. A velocity trade risks profits rather than capital and trails fast. A magnitude or hybrid trade keeps its original stop and is carried overnight (MC P5-R23, P5-R24, P6-R26). Never trail velocity-tight and then hold as a hybrid (P6-R27). Evaluate each style with Chirag's method (DD P4-R20–R23):
1. Tag every trade's style before entry.
2. For each style, count the breakeven stop-outs that later reached +3R: by the Day-0 close for velocity, by Day 10 for magnitude.
3. Keep a style's rule if at least 90% of its trades do as well under it.

**Q503. Does “breakeven” include both entry and exit costs plus expected slippage?**
*Default (test).* Cost-plus for a long is the exit price where realised and remaining net cash P&L would equal zero under the declared fee model. For an untouched position, solve `q*(exit-average_entry) - estimated_total_costs(q,exit)=0`; include entry charges and the chosen exit-slippage allowance. With partial exits or adds, use the full event/attempt cash ledger rather than one price shortcut. A price at this level is still not a guaranteed realised breakeven.

**Q504. What happens if the stock repeatedly revisits entry while the larger structure remains intact?**
*Taught + Default (test).* A velocity trader is out on the first revisit, at the cost stop. After a failed pullback, a stop-out is "very high" probability (DD P5-R11), and winners don't come back to the gate (P5-R10). A magnitude holder with a bias keeps the original stop (MC P5-R24); DCB "didn't really decline" after its gap (P6-R25). But stagnation with no demand push marks a lower-quality trade (P6-R31). Default: if price revisits entry a second time on Day 0 after 10:00, cut half. On a third revisit within Days 1–5, exit the rest.

**Q505. When does a lack of progress trigger a time exit rather than waiting for the price stop?**
*Taught + Default (test).* Anurag wants no capital at risk by about 11:00 on Day 0 (MC P6-R20). He names the cost of wide stops: "holding on to losses which are not moving for a very long time" (P6-R28). When capital is stuck in a consolidation, decide by your objective and trim for opportunity cost (DD P2-R18, P2-R21). Stockbee keeps setup-failure exits separate from objective exits (SB-SYSTEM2014-R5). Default: at 15:15 on Day 0, exit any trade below +0.5R that isn't tagged magnitude. Exit a carried trade that makes no new closing high by Day 5.

**Q506. What measurable feedback justifies reducing size without closing the entire position?**
*Taught + Default (test).* Anurag's main case is an extended position that breaks down intraday, such as Day 1 after an upper circuit. Sell part as a hedge and keep a 50%–2/3 core. Put a stop on the hedge immediately, and buy back with a resting order near the sell price (DD P3-R48, P3-R49, P4-R1–R6). Other reasons to trim:
- large open profit in R: 12.5% on a 1.5% stop is about 8.5R (DD P4-R8);
- margin needed for new EPs (P2-R21);
- your own well-being (P5-R29).

A magnitude trade takes no partials (MC P4-R54). Default hedge trigger: a break of the prior 5-min swing low while at least 5R in profit.

**Q507. If demand strengthens after a normal pullback, what evidence permits retaining the remaining risk?**
*Taught.* A reclaimed pullback is "the strongest sign that demand is sustaining" (MC P7-R21). Other evidence:
- a post-EP flag that turns up before reaching the stop (P7-R36);
- a Day-4 highest close on heavy volume after a Day-3 reversal (P5-R31);
- holding up while the market corrects (P6-R36);
- holders sitting on 15–20% profit who refuse to sell (P6-R37).

After a reclaim, Anurag trails the stop just under the reclaimed pullback (₹320 → ₹314), not to cost (P7-R20).

**Q508. Can intraday noise be ignored while the position is still managed against its original higher-timeframe thesis?**
*Taught.* Yes, but only if the trade was tagged magnitude or hybrid before entry; then you keep the original stop and carry it (MC P5-R24, P6-R26). The 1-min chart is for entry precision, and "1 minute can also be noise" (MC P4-R28, P4-R45). Review the trade on the higher timeframe (P7-R26). What you can't do is manage on the 1-min chart and switch to the daily once the trade goes wrong (P6-R27), or decide on the fly to carry a failed day trade (P5-R25).

**Q509. What exact event changes the trade from opening execution mode to multi-day management mode?**
*Taught + Default (test).* The sources tie the switch to the objective set before entry (MC P7-R33, P5-R26), since most Day-0 action is over within the first hour (P7-R25). Default: switch when the stop reaches cost-plus or at 11:00, whichever comes first. After that, make no stop changes on the 1-min chart; manage on 5-min and daily closes. At 15:15, carry only trades tagged magnitude or hybrid at entry, plus velocity trades whose stop is above cost. Convert any MIS position to CNC before the broker's square-off.

**Q510. Is a management decision based on the stock's behaviour or on discomfort with the unrealised profit figure?**
*Taught + Default (test).* Ask it outright: are you trading the trade or your P&L (DD P5-R28)? Trading for well-being is acceptable when it would otherwise distort your decisions (DD P5-R29, P5-R31), but record it as such. Default: log every manual action with its trigger. Valid triggers are price events: a swing-low break, a failed reclaim, a hedge trigger. Tag P&L-only triggers ("up 10%", "gave back ₹X") as "well-being", and review their cost in R each month.

**Q511. Which management adjustments are permitted discretion, and how is each override recorded?**
*Taught + Default (test).* Chirag allows himself a narrow band around his 1R rule, sometimes moving a little faster or later (DD P4-R29). Anurag trims when it "doesn't feel right" (DD P5-R29). A trader may exit on a Day-3 reversal, while a fund manager waits for the stop (MC P5-R34). Default permitted overrides: move to cost earlier than the rule (never later), take a hedge-sale trim, or exit early on a market-wide shock. Never widen a stop. Log each override with the time, the rule versus the action taken, a reason code and the price. Then compare its outcome in R with what the rule would have produced.

**Q512. What prevents a weak opening trade from being relabelled a high-conviction swing to avoid taking the planned loss?**
*Taught + Default (test).* Classifying the trade before entry. Anish: decide day trade or carry-with-full-stop before entering, and never carry a failed day trade on the fly (MC P5-R25, P5-R26). Anurag: trailing like a velocity trade and then holding like a hybrid is the mismatch that gets you stopped out (P6-R27), and "half-ass conviction" breaks systems (P5-R33). Conviction is built on Days 2–5 from evidence, not from hope (P7-R35). Default: the initial stop can only move up, and the trade's tag can't change after the fill.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** attempt objective, frozen R0, observed pullbacks, active protection, and permitted stop-change rules.
- **Decision:** Management decisions use confirmed price/position states and explicit thresholds. Moving to cost, waiting for reclaim, and retaining original risk are separate policies.
- **Acceptance check:** Validate a trail modification before treating risk as reduced. A profitable opening burst cannot guarantee the eventual realised loss remains within 1R.
