## 16. Liquidity, turnover, and realistic position capacity

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The sources give only floors (market cap ≥₹1,000 cr, turnover ≥₹5–10 cr) and the point that the EP day is the most liquid day, so size, exit time and stress tests must be built from pre-event median turnover and tested.

**Q257. What liquidity is needed to enter the planned quantity and to exit it under less favourable conditions?**
*Taught + Default (test).* Taught floors: turnover ≥₹5 cr, which Chirag may raise to ₹10 cr because the stocks he actually trades do ₹60–80 cr a day (DD P2-R37 ~0:53:17); drop illiquid gappers (MC P4-R23). Day 0 is the most liquid day to build size (MC P7-R39), but the exit may come on a normal day. Default: enter only if the planned position is ≤5% of the pre-event 20-day median daily turnover and the entry order is ≤10% of the value traded in the trigger minute. That lets you exit in about half a session at 10% participation even if turnover falls back.

**Q258. Is liquidity assessed in traded shares, rupee turnover, spread, depth, impact cost, and trading frequency separately?**
*Taught + Default (test).* The sources use one measure: rupee turnover, not share volume (DD P3-R10, P3-R14, P3-R15). Default: store the others separately, because they fail differently. Turnover (₹ per day), spread (% of price), visible depth (₹ within 0.5% of the best price), impact cost (expected slippage for your order size) and trading frequency (trades per minute, share of 1-minute bars with no trade). A stock can pass turnover on a few block trades and still fail spread and frequency.

**Q259. What historical mean and median daily rupee turnover are measured before the EP?**
*Default (test).* Over the 20 sessions ending the day before Day 0, measure the mean and the median of daily traded value, plus the 50-session median as a slower check. Exclude earlier result days and any day with a move >8%, so one event doesn't inflate the base. The 20- and 50-day windows are the ones Chirag's audience uses for volume (DD ~1:04:03). If mean ÷ median exceeds 1.5, a few spikes drive the average, so let the median set capacity.

**Q260. Is turnover calculated from actual traded value or approximated using a price times volume, and how large can that error be?**
*India fact + Inferred.* Use actual traded value: NSE's bhavcopy reports total traded value per security, and VWAP × volume reproduces it. Close × volume is an approximation whose error equals (close − VWAP) ÷ VWAP. On ordinary days that is usually 1–2% or less. On an EP day with a 5–10% range and a close near the high, it can overstate turnover by several percent. That error matters far less than using a mean instead of a median (Q261).

**Q261. How much does a single unusually active day distort the average-liquidity estimate?**
*Default (test).* A median reduces sensitivity to isolated spikes; it does not establish sufficient liquidity. Calculate pre-event mean, median, lower-tail turnover, active-trading frequency, spread, and intended-size impact using observations known before entry. Retain raw event days and the exclusion reason for every cleaned baseline. A robust baseline and a stressed-exit model answer different questions; neither should be inferred from market cap or a single exceptional EP day.

**Q262. Does an apparently liquid stock have continuous trading or only intermittent large transactions?**
*India fact + Taught + Default (test).* Check it directly. NSE's bhavcopy gives the number of trades per day, so average trade size = traded value ÷ trades. Default red flags: fewer than 1,000 trades a day; a high average trade size with a low trade count (a few blocks); or no trade in >10% of first-hour 1-minute bars on a normal day. Anurag's point that an EP "brings liquidity to illiquid stocks" (MC P5-R40) holds on Day 0, but your exit may fall on an ordinary day.

**Q263. How is the bid-ask spread expressed as a percentage of price and as a fraction of planned per-share risk?**
*Default (test).* Spread % = (ask − bid) ÷ mid × 100. Spread as a share of risk = (ask − bid) ÷ (entry − stop). On Waaree RTL's ₹1,231 entry with a ₹25 stop (MC P4-R37), a ₹0.50 spread is 0.04% of price and 2% of the per-share risk. Default limits: spread ≤0.15% of price and ≤5% of per-share risk when you place the order. Measure it in the trigger minute, not at 9:00.

**Q264. How many shares can be executed across available price levels before estimated slippage becomes unacceptable?**
*Default (test).* Walk the visible book: add up the offers level by level until your quantity is covered, and compare the average fill with the trigger. Accept if expected slippage is ≤0.25% of price or ≤15% of the stop distance, whichever is smaller (0.3% on a 2% stop, so 0.25% binds). The standard feed shows only five levels, so this is an estimate. Compare it with your actual fills over 30 trades and recalibrate.

**Q265. Does visible depth replenish during trades, or disappear when orders approach it?**
*Default (test).* The sources don't cover it, so observe it. For 20 Day-0 trades, record the visible offer quantity at your trigger level 10 seconds before, at, and 10 seconds after your order. If quantity vanishes as price approaches, count visible depth at half its size. Anurag rests the order at the trigger in advance (DD P4-R41, MC P4-R34), so your order is already queued and doesn't have to chase depth.

**Q266. What participation limit applies to recent intraday volume, ordinary daily volume, and rupee turnover?**
*Default (test).* The sources give none; Chirag only notes that his stocks trade ₹60–80 cr a day (DD P2-R37). Three caps to test:

- Entry order ≤10% of the value traded in the previous 1–2 minutes.
- Position value ≤5% of the pre-event 20-day median daily turnover.
- Planned exit participation ≤10% of a normal day's volume.

**Q267. How long would it take to liquidate the position using a conservative participation assumption?**
*Default (test).* Sessions to exit = position value ÷ (participation × median daily turnover). Example: a ₹50 lakh position, ₹10 cr median turnover and 10% participation give 0.5 session. Target ≤0.5 session at normal turnover and ≤1 session if turnover falls to its pre-event level; above that, cut size.

**Q268. If EP-day turnover falls back to its pre-event level tomorrow, is the proposed position still manageable?**
*Inferred + Default (test).* Plan as if it will. The EP day is the most liquid day (MC P7-R39, DD P1-R17), so Day-0 turnover overstates tomorrow's exit capacity. Size against pre-event median turnover, not Day-0 turnover, and the position stays manageable by construction. If a held position exceeds 5% of pre-event median turnover, trim on strength while Day-1 and Day-2 liquidity is still high.

**Q269. How is buy-side impact estimated separately from stressed sell-side impact for the intended order size?**
*Default (test) + India fact.* Buy side: walk the Day-0 book at the trigger (Q264). Stressed sell side: assume the spread doubles, visible bids halve and turnover reverts to the pre-event median, then compute slippage for selling the whole position at 10% participation. Add gap risk: a stop can fill well below its trigger on a gap-down, and in a non-F&O stock a lower-circuit lock can leave you unable to sell at all (India fact). Stockbee's sizing maths also assumes no large adverse gap (SB-RISK2014-R5).

**Q270. What liquidity deterioration requires cancelling an unfilled order, reducing an existing position, or skipping the trade?**
*Taught + Default (test).* Taught: drop a gapper that goes "completely out of action" for ~3 minutes (MC P6-R4), and skip illiquid gappers even with good setups (MC P4-R23, P6-R46). Default: cancel an unfilled entry if the spread exceeds 0.3% or the visible offers within 0.5% of the trigger fall below your quantity. Reduce a held position to ≤5% of the current 20-day median turnover if turnover falls 50% below its pre-event level. Skip any name whose band or surveillance stage tightens.

**Q271. What absolute liquidity floor and account-specific capacity cap belong in the scan, and what evidence supports them?**
*Taught + Default (test).* Floor (taught): market cap ₹1,000 cr–₹2 lakh cr, no 5% band, turnover ≥₹5 cr and maybe ₹10 cr (DD P2-R37); MC uses ~₹1,000 cr (MC P1-R42, P4-R22). Evidence: none quantified. Chirag calls liquidity columns "supporting data" (MC P1-R9), and Anurag called a ₹1,600 cr name "very small" (MC P6 ~3:07:44; MC inconsistencies #16). Account cap (Default): position ≤5% of pre-event median turnover. Test both on your own event list by comparing slippage and expectancy across turnover bands of ₹5–10, ₹10–25, ₹25–60 and >₹60 cr.

**Q272. At what account size does the current EP universe become too small to support the same strategy?**
*Default (test) + Taught.* Solve for it. If a full position is 25% of capital (0.5% risk with a 2% stop, MC P4-R36) and must stay ≤5% of median turnover, the largest account = turnover × 5% ÷ 25% = 0.2 × turnover. At the ₹10 cr floor that is ₹2 cr; at Chirag's typical ₹60–80 cr it is ₹12–16 cr. Anurag says liquidity, not setups, is what binds when scaling in India (DD P1-R17). Count how many season EPs pass at your size. When fewer than ~20 a year pass (Anurag takes 30–40, DD P5-R20), cut the position % or accept fewer trades.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** pre-event turnover distribution, current spread/depth, planned rupee notional, participation, and stressed sale horizon.
- **Decision:** Capacity is quantity-dependent and can bind below risk-based size. Use ordinary and stressed liquidity, not EP-day activity alone.
- **Acceptance check:** A lower-band no-buyer state has zero immediate exit capacity. Competing 1–2% and 5% participation proposals require a selected policy, not whichever produces more shares.
