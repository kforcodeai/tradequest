## 40. Stress scenarios and concrete decision drills

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Each drill ends in an action written in advance. When the context is stretched, the sources mostly favour skipping or waiting. When a system fails, protect the position first. Size overnight exposure for the gap, not for the stop.

**Q641. A strong result produces a large gap after a sharp pre-event run; what decides between Day 0, waiting, and skipping?**
*Taught + Default (test).* The speakers differ:
- **Chirag:** a steep run in the last ~4–7 days kills the gap. Skip Day 0 and trade the follow-through or failure reset (MC P3-R23, MC P3-R24, MC P4-R17).
- **Anurag:** a "surprise over the surprise" can still hold; otherwise wait for an EP pullback, as in OFSS (MC P4-R14, MC P4-R15).

A 20–30% run before results plus an upper circuit means instant over-extension (DD P3-R45). Default: run-up = close(D−1) ÷ lowest close of D−7…D−1, minus 1.
- **Under 10%, with a 3–10% gap:** a normal Day 0.
- **10–20%:** Day 0 only with a bias written down beforehand, at half size.
- **Over 20%, or a gap above 10%:** skip Day 0 and watch for a base of 1–20 days (MC P3-R43).

**Q642. A neglected stock gaps above its base but opens with a wide red bar; what exact development makes it actionable?**
*Taught + Default (test).* A slightly red first bar is Anurag's best open: when price takes out its high, demand is reconfirmed (DD P4-R38, MC P6-R2). A wide rejection bar is a skip (Thyrocare, MC P6-R11). Instead, track the stock for a failed breakdown (MC P7-R3). Default: the stock becomes actionable only when both of these hold:
1. Price trades above the first-bar high before about 9:45.
2. A valid stop sits within 2%: the low of the setup bar after a tight consolidation in minutes 2–4 (MC P4-R29, DD P5-R9).

If the only logical stop is the day low, 4–6% away, skip (DD P5-R6). Missed is missed (MC P5-R28).

**Q643. A candidate passes turnover filters but its spread consumes much of the planned risk; what quantity or no-trade decision follows?**
*Default (test).* Cost-to-risk ratio = round-trip (quoted spread + expected impact + charges, in %) ÷ stop distance in %.
- **0.10 or less:** full size.
- **0.10–0.20:** halve the size, or widen to a valid structural stop only if size drops to keep the rupee risk the same.
- **Above 0.20:** no trade.

Also cap the order at the visible top-5 offer depth. This follows the NSE impact-cost idea (*India fact*). A turnover filter (₹5 cr or more, DD P2-R37) doesn't guarantee Day-0 depth. Drop illiquid gaps even when the setup looks good (MC P4-R23, MC P6-R46).

**Q644. Two equally ranked sector peers trigger together while only one fits the risk budget; what breaks the tie?**
*Taught + Default (test).* Break the tie in this order:
1. **Own catalyst over sympathy:** the peer with its own results and its own gap.
2. **Neglect:** the one nobody is watching (DD P1-R3, DD P1-R7).
3. **Room:** an ATH or a void above (MC P3-R33, MC P3-R34), and no 200-MA wall (MC P6-R58).
4. **First trigger:** the first to take out its first-bar high. Re-rank bar by bar and "get your first bias" (MC P7-R6, MC P7-R8).
5. **Higher turnover.**

Don't use RVOL (MC P7-R27). A gap in a heavily tracked large cap signals more surprise (MC P5-R44). Don't split into two half positions: same theme, same risk.

**Q645. Three existing EP positions and a new candidate all depend on the same policy theme; how is aggregate exposure assessed?**
*Default (test) + Taught.* Treat the whole theme as one position:
- **Theme capital risk** = Σ (entry − stop) × qty. Cap it at 1.5% of equity, i.e. three trades at 0.5%.
- **Theme gap risk** = Σ position value × an assumed 10% adverse gap across the theme. Cap it at 5% of equity.

Stockbee warns that several positions add up to aggregate exposure (SB-RISK2014-R4). Qullamaggie caps one instrument at 30% of equity overnight (Q-SETUPS2021-R2). To add the fourth name, first trim the weakest holding, as Anurag trimmed Bandhan to fund Thermax (DD P2-R21), or skip it (MC P7-R17).

**Q646. The first entry is stopped, price immediately reclaims, and the original catalyst remains intact; what permits another attempt?**
*Taught + Default (test).* Anurag: "the entry failed, not the stock", so re-enter at the next logical point (MC P7-R19, MC P6-R24). Re-buying with a fresh stop is allowed (DD P2-R22). Default: a second attempt needs all of these:
1. A reclaim of both the stop-out level and the first-bar high.
2. A new tight setup bar, with a stop no more than 2% below it.
3. Total risk on that name for the day of no more than 1.5R.
4. Entry before about 11:00 (MC P6-R20).

Take a third attempt only on a later day, as a follow-through. "Missed is missed" (MC P5-R28) forbids chasing, not re-entering on a new setup.

**Q647. An entry gains 1R, stops near cost, and later trends strongly; how is that outcome reviewed under the chosen management style?**
*Taught + Default (test).* Judge it against the objective chosen before entry (MC P5-R20):
- **Velocity:** moving the stop to cost after 1R was correct. The scratch is the planned price, the "poison" of tight trailing (MC P6-R23, MC P6-R28).
- **Magnitude, or with a bias:** raising the stop to cost broke the plan (MC P6-R27).

Log the MFE after exit, in R, and don't regret any single case (DD P5-R21). Every 20–50 trades, run Chirag's test: how many 1R scratches would a 1.5R–3R trail have saved (DD P4-R21–R23)?

**Q648. Price rises immediately but the protective order is rejected; what is the required next action and maximum acceptable delay?**
*India fact + Default (test).* Brokers can reject a stop for margin, price-band or "no holdings" reasons. ICICI, for example, rejects a sell order placed before the buy has filled (DD P5-R3). Action:
1. Re-place the stop within 30 seconds.
2. If it is rejected twice, sell manually the moment price touches the stop level, or sell half at once.
3. Leave the position unprotected for at most 2 minutes. After that, cut it to a size whose 5% adverse move costs 1R or less.

Where your broker allows it, attach the % stop at entry (Zerodha, DD P5-R4).

**Q649. The broker reports a partial fill while the screen price runs away; how are quantity, stop, and outstanding orders reconciled?**
*Default (test).* The filled quantity is the position.
1. Put a stop on exactly that quantity, at the planned level, at once.
2. Cancel the unfilled remainder. Don't raise the limit to chase (MC P5-R28).
3. Reconcile on the broker's positions page, not the order window.

If the run continues, any pyramid needs its own trigger (MC P4-R43). Log the shortfall. If more than 20% of your trades fill only partly, cut size or move to more liquid names.

**Q650. A stop-limit triggers without filling and the stock keeps falling; what executable contingency applies?**
*India fact + Default (test).* An Indian stop-loss (SL) order turns into a limit order at the trigger. If price jumps past the limit, the order rests unfilled; a stop does not guarantee execution (SEBI risk disclosure, bank intro). Contingency:
- **Beforehand:** set the limit 0.5–1% below the trigger, and don't set levels with hyper-precision (MC P4-R50).
- **If it triggers but doesn't fill:** within 15 seconds, change it to a market order, or to a limit 2% below the last traded price.

Check which stop order types your broker offers today.

**Q651. An overnight position opens far below its stop with no buyers at the lower band; how is the loss and response handled?**
*India fact + Default (test).* Non-F&O stocks have 2/5/10/20% price bands. At a locked lower band only sellers queue, so you can't exit until buyers return. Place a sell at the band price at once to take time priority in the queue, then deal with the rest next session. Book the actual loss in R. A 25% position (a 2% stop at 0.5% risk, MC P4-R36) caught by a 20% band loses 5% of equity, i.e. 10R. To prevent this, size overnight carries for the gap, not for the stop.

**Q652. An apparently poor earnings release gaps up and holds while an excellent result gaps up and fails; what evidence governs each decision?**
*Taught.* Price governs both.
- **Poor result that holds:** the catalyst is "the least important factor" (DD P1-R4), and an EP can be taken on price action alone (MC P2-R15, DD P2-R17). A stock that holds or rises while others fall builds conviction (MC P6-R25, MC P6-R36): Ixigo held despite weak results. Enter on the follow-through.
- **Excellent result that fails:** popular or priced-in stocks fail (DD P1-R7, DD P3-R40), and a hyped stock that keeps failing should scare you (MC P4-R18). Exit at the stop.

Chirag also warns that gaps on window-dressed results usually fail (MC P2-R13).

**Q653. NIFTY rises while small-cap breadth and the EP watchlist deteriorate; which regime takes precedence for the active universe?**
*Inferred + Default (test).* Small-cap breadth and the EP tally decide, because the EP universe is mid- and small-caps (₹1,000 cr–₹2 lakh cr, DD P2-R37). A weak market can stall even good catalysts (DD P1-R12). "Gap and trap" seasons call for confirmation, not open entries (MC P5-R4, MC P5-R15). Default: go defensive if NIFTY is up but either of these holds:
- 2 or fewer of the last 10 qualified gaps worked;
- the universe's 10-day count of ≥4% up-movers is below its count of down-movers.

Defensive means confirmation entries only, 0.5× size, and no Day-0 overnight carry unless the stop is at cost-plus.

**Q654. India VIX rises sharply before a major event while the candidate remains strong; what changes in size or holding permission?**
*India fact + Default (test).* India VIX is NSE's 30-day implied volatility of NIFTY options. The sources never use it. Default, when VIX rises more than 20% in 5 sessions before a dated event (the Budget, election results, RBI policy):
- **Day-0 entries:** keep them, since feedback comes by about 10:00 (DD P4-R34).
- **Overnight carry:** only positions with the stop at cost-plus or at least 2R of open profit.
- **New carries:** half the normal position value.

Return to full carry once the event has passed and VIX is back below its level before the spike.

**Q655. After several small losses the season's best candidate appears; what prevents both revenge sizing and unjustified avoidance?**
*Taught + Default (test).* Size comes from the formula, not the mood: the standard 0.5% risk (MC P4-R36), the same as after wins. Anurag says to take all 30–40 EP trades a year, because 3–6 of them make it (DD P5-R20). "Half-ass conviction" breaks systems (MC P5-R33). Trade the trade, not your PnL (DD P5-R28). Default:
- No more than 1× standard risk, unless a written A+ checklist allows 1.5×.
- No less than 1×, unless the drawdown schedule (topic 42) has already cut risk.
- Write the size down before 9:15.

**Q656. A daily chart suggests an ideal historical entry that could not be filled in real time; how is that discrepancy represented in research?**
*Taught + Default (test).* Judge by what was visible at the time, e.g. at 9:20 (MC P7-R18). Even the 1-minute chart distorts in hindsight (DD replay 4, DD P5-R23–R26). In research, count a daily-chart entry as executable only if 1-minute data shows a fill at the trigger, plus slippage, after the setup bar closed. Record three figures: theoretical R, executable R, and missed (no fill). Also count where the setup formed and then failed (MC P6-R41).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** scenario initial state, simulated data/order events, expected resulting exposure, and required reason codes.
- **Decision:** Convert each narrative drill into a state-transition acceptance case before implementation. Expected outcome is correct risk handling, not a profitable trade.
- **Acceptance check:** Include concurrent triggers, late fills after cancellation, two exit triggers, corrected filings, stale breadth, and multi-day no-buyer circuits. No scenario may assume impossible liquidity.
