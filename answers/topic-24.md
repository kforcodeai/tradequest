## 24. Initial stop logic and thesis invalidation

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Both teachers anchor tight initial stops on the entry. Anurag uses a bracket of 2% or less, or the breakout-bar low, and never the day's low. Chirag uses a fixed rupee amount of about 1.5%. The event-day low is a separate “deep stop” for a multi-day thesis, taken at smaller size. A stop between the two (the “middle stop”) is rejected.

**Q385. Is the stop based on a structural level, a fixed percentage, volatility, or an explicit combination?**
*Taught.* A combination, and each source mixes it differently:
- Anurag uses a fixed-% bracket of 2% or less, tightened to structure (MC P7-R29, P6-R5; DD P5-R5). He anchors on the breakout-bar low and never the day's low (DD P5-R6, P5-R9).
- Chirag uses a fixed rupee amount of about 1.5%, delinked from the chart (DD P4-R24, P4-R27).
- Shubham uses a flat 2% (MC P4-R37).
- The red-first-bar setup uses the day low (MC P6-R2).
- Qullamaggie uses the session low within 1–1.5 ATR, which is structure plus volatility (Q-EP2021-R3).
- Stockbee uses the event-day low (SB-FLOW2014-R5) or the two-day low (SB-EP2010-R6).

**Q386. What hypothesis does each proposed stop protect: immediate momentum, an intraday structure, or a multi-day advance?**
*Inferred.* Each stop protects a different hypothesis:
- A stop of 2% or less, or at the breakout-bar low, protects the immediate FOMO momentum. If that thesis is valid you don't need to wait for the day's low to break (DD P5-R7), and the answer comes by ~9:45–10:00 (DD P4-R34).
- A day-low or first-bar-low stop protects the intraday structure, as in the red-bar setup (MC P6-R2).
- The gap-day low protects the multi-day advance. It is a bet that the pullback won't be deep or sharp and the moving averages will catch up (MC P5-R35).

Write the protected hypothesis next to each stop in the journal.

**Q387. When is the first-bar low meaningful, and when is it merely an arbitrary consequence of the chart interval?**
*Taught + Inferred.* It is meaningful when the first bar is the setup itself. A red first bar is “only an anchor point to gauge demand” (DD P5-R24), and its low is the stop for the buy-stop at its high (MC P6-R2). That stop was about 1.5% in Persistent. It is arbitrary when the first bar is a wide opening bar. Anurag says the bar after the opening minute is always wide, so the day's low lands 4–6% away (DD P5-R6). Inferred: use the first-bar low only if it sits inside the 2% bracket. Otherwise anchor on the consolidation or the breakout bar.

**Q388. When does a breakout-bar low provide a better invalidation level than the low of the day?**
*Taught + Inferred.* Anurag calls the breakout-bar low “a valid anchor point”. It was about 0.8–1% away in his replay, and he says a healthy pullback shouldn't reach the day's low (DD P5-R8, P5-R9). In Persistent the group preferred the day low (~1.5%) to the second-bar low (MC P6-R3). Priyanshu dissented, and Anurag said the stop “could have been much tighter”. Inferred rule: use the breakout-bar low when the day low is more than 2% away. Use the day low when it is within 2% and the breakout bar is tiny.

**Q389. When is the event-day low appropriate, and when does its distance make the entry unattractive?**
*Taught.* The gap-day low suits a multi-day bet (MC P5-R35), such as a magnitude or hybrid objective backed by a bias (P5-R24, P6-R26). The bet is that the pullback won't be deep and the moving averages will catch up. It costs size. In Waaree RTL the day low was about 4% below the ₹1,231 entry, which halved the position to about 12.5% (MC P4-R36). That stop (₹1,178) was still hit in the later reversal (P5-R35). Anurag says a day-low stop 4–6% away “destroys the math” for a Day-0 entry (DD P5-R6). Stockbee and Qullamaggie use it by default (SB-FLOW2014-R5, Q-EP2021-R3).

**Q390. What buffer is needed for tick size, spread, ordinary noise, and the intended trigger condition?**
*Taught + India fact + Default (test).* Anurag adds no buffer, even for low-ADR stocks: “keep it the tightest possible… if it has to work, it will work” (MC P7-R30). He also told Aditya not to be hyper-precise. A trigger at exactly the ₹1,219 swing low invites shake-outs, and a level a couple of rupees away can be hit when the exact level isn't (MC P4-R50). India fact: the exchange sets tick size by price band; check NSE's current tick-size table. Default (test): set the trigger at the level minus the larger of 2 ticks or 0.1%, and the limit 0.5% below the trigger (Q405).

**Q391. How is the stop assessed against the stock's typical adverse movement before successful follow-through?**
*Taught + Default (test).* Anurag's benchmark is that the best EPs have near-zero maximum adverse excursion (MAE): “winning horses never come back to the gate” (DD P5-R10). A healthy pullback stays above the day's low (P5-R8). Default (test): for each variant, compute the MAE of eventual winners, in % and in ADR units. Count a trade as a winner if it reaches +3R or closes above entry on Day 2. Set the stop at about the 85th–90th percentile of winners' MAE, in line with Chirag's rule of keeping a stop if ~90% of trades still work (DD P4-R26). Re-check after every 30 new trades.

**Q392. If a fixed-percentage stop is used, what evidence shows that it works across price and volatility categories?**
*Taught + Default (test).* Chirag: test a fixed stop with data, and keep it if ~90% of trades still work (DD P4-R26). Anurag doesn't apply one flat % to every stock. A 2% stop can be overkill on a large cap (MC P6-R5, P6-R6), and very high-priced stocks (around ₹30,000) get rupee stops (P6-R7). Default (test): split results by price bucket (under ₹300, ₹300–2,000, over ₹2,000), by ADR tercile and by market cap. The fixed % works only if no more than 15% of eventual winners get stopped out in every bucket.

**Q393. Can a stop be so tight that the resulting larger position increases gap and execution risk?**
*Taught + Inferred.* Yes. Stockbee notes that tight stops produce large positions, and that the sizing maths assumes an exit near the stop without a big gap (SB-RISK2014-R4, R5). At 0.5% risk a 2% stop gives a 25% position, and Persistent could have carried 20–35% (MC P4-R36; P6, ~2:39). A 10% overnight gap on a 25% position costs 2.5% of equity, or 5R. Qullamaggie keeps overnight exposure in one stock to 30% or less (Q-SETUPS2021-R2). Default (test): cap each position at 25% of equity and at 1% or less of the stock's 20-day average turnover.

**Q394. What maximum stop distance is permitted for each entry variant, and what happens when it is exceeded?**
*Taught + Default (test).* Taught maximums by entry type:
- Day-0 1-min entries: 2% or less (MC P7-R29; DD P5-R5 says 1.5–2%).
- Open (anticipation) entries: 2%, or a half position with a 4% stop (MC P5-R2, P5-R3).
- Anish's scale-in: 4% at 12.5% size, then add with a tighter stop (P4-R39).

Default (test) for follow-through and reset entries: no more than 2× ADR and no more than 8%. If the structure needs a wider stop, skip the trade or wait (MC P7-R10, P6-R8). Never keep the size and widen the stop.

**Q395. What minimum stop distance prevents insignificant quote noise from defining the trade?**
*Default (test).* The sources go as tight as the entry allows (MC P7-R29, P7-R30), about 0.8–1% in one replay (DD P5-R9), but set no floor. Proposed minimum: the largest of 0.75%, 0.3× the 20-day ADR, and 10 ticks or 3× the bid-ask spread at entry, whichever of those two is larger. On a 1-min chart, the stop must also sit below the low of at least one completed bar. Check this against your data: stops tighter than the floor should show more stop-outs among eventual winners.

**Q396. Is an intraday breach, a completed bar, or a daily close required for each type of exit?**
*Taught + Default (test).* The Day-0 initial stop is a resting intraday order, placed right after the fill (DD P5-R3). An open entry exits at once if the first bar is negative (MC P5-R2). Anurag warns against cancelling a trade on one 1-min bar (P4-R45), and a breakdown bar calls for caution, not an automatic exit (P4-R47). Failure-reset logic uses daily bars (MC P3-R45). Default (test):
- hard stop: an intraday breach;
- discretionary early exit: a completed 5-min bar closing beyond the level;
- invalidation of a follow-through or reset: a daily close.

**Q397. If the price thesis fails before the hard stop is reached, what rule permits an earlier exit?**
*Taught.* Anurag says you don't have to wait for −1R. Any of these already invalidates the FOMO thesis:
- losing the breakout-bar low (DD P5-R9);
- a failed pullback after entry (P5-R11);
- a stop-out below the trail level after a move up (P5-R15).

Vishwa exits an open entry at once on a negative first bar (MC P5-R2). A trader can exit a reversal day at his own discretion, but a fund manager waits for the stop (MC P5-R34). Default (test): write the early-exit condition for each variant in advance, and record whether it fired.

**Q398. What prevents moving a protective stop farther away after the position starts losing?**
*Taught + Default (test).* Anish says take the whole decision when the trade is taken. Never decide on the fly to carry a failed day trade with a wider stop (MC P5-R25, P5-R26). Don't trail a trade velocity-tight and then hold it like a hybrid (P6-R27). Default (test): stops move only up. Your process forbids any change that lowers a stop. Most broker terminals allow it, so the check is yours. Log every stop change with its time. Count a widened stop as a rule breach in review, whatever the outcome.

**Q399. Does a longer holding objective require a different entry and initial size instead of a later stop expansion?**
*Taught.* Yes. Set the objective before entry (MC P5-R20, P5-R26). Classify each trade up front as a day trade or a carry with the full stop (P5-R25). With a bias, you can keep the original stop instead of trailing it to cost (P5-R24). Magnitude and hybrid trades are carried overnight (P6-R26). A longer objective calls for either:
- a deeper stop with smaller size (P6-R8; Vishwa's half position with a 4% stop, P5-R3); or
- a later entry in the post-EP days, where Anurag builds conviction (P7-R35).

Never widen the stop later (P6-R27).

**Q400. How are competing stop methods compared on the same event sample using net results and actual fill assumptions?**
*Default (test).* Method from DD P4-R19–R23, P4-R26 and P3-R17:
1. Use one event list, failed EPs included.
2. For each event, simulate each stop method on 1-min data with the same entry and exit logic: flat 1.5%, flat 2%, breakout-bar low, day low, event-day low, ATR-based.
3. Fill each stop at the next trade below the trigger, minus slippage (Topic 25), and deduct charges.
4. At a fixed ₹ risk per trade, compare expectancy in ₹ and in R, the maximum drawdown and the winners lost.

Aim for at least 50 events per variant, and hold out the latest quarter for validation.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** selected invalidation model, units, tick rounding, trigger condition, and acceptable price-to-stop geometry.
- **Decision:** Choose structural or fixed-distance protection explicitly; an account-risk shortage is solved by quantity or skipping, not moving invalidation arbitrarily.
- **Acceptance check:** For a protective long sell, price rounding and trigger/limit relationship must satisfy both policy and broker rules. A close-based invalidation still needs a stated intraday catastrophe policy.
