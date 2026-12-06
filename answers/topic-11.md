## 11. Market breadth, sector breadth, and EP participation

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The videos don't use breadth; Stockbee's Market Monitor (4% daily movers, 25% and 50% moves over a month or quarter, 13% over 34 sessions) is the only source, so every Indian threshold below is *Default (test)*, and the follow-through rate of recent qualifying EPs is the most direct breadth gauge for this setup.

**Q177. What is the breadth universe, and does it match the stocks actually being traded?**
*Taught + Default (test).* Stockbee counts US common stocks and excludes ETFs (SB-MM2014-R1). Default: build breadth on your own tradable universe, so it describes the stocks you trade: NSE EQ-series stocks with ₹1,000 cr–₹2 lakh cr market cap, ≥₹5 cr daily turnover and no 5%-band names (DD P2-R37), with ETFs excluded. Keep a second, wider count (all EQ stocks above ₹500 cr) for context only.

**Q178. Is breadth equal-weighted, capitalisation-weighted, or based on a fixed point-in-time stock list?**
*Inferred + Default (test).* Equal-weighted counts, as in Stockbee's monitor (SB-MM2014-R2, R3). Rebuild the list monthly from point-in-time market cap and turnover, and keep stocks that were later delisted in the history, to avoid survivorship bias. Cap-weighting would only repeat the index and hide damage in small caps.

**Q179. Which measures are used: advances versus declines, new highs versus new lows, or shares above selected moving averages?**
*Taught + Default (test).* Stockbee's set: daily counts of stocks up and down ≥4% with an activity condition; 25% and 50% moves over about a month and a quarter; and 13% moves over 34 sessions (SB-MM2014-R2, R3). Default Indian set: (1) up-4% and down-4% counts, with volume above the prior day's; (2) % of the universe above its 50-DMA; (3) 52-week new highs minus new lows; (4) the qualifying-EP follow-through rate (Q187). Start with these four and add nothing until tested.

**Q180. How are unchanged stocks, suspended stocks, new listings, and missing quotes treated?**
*India fact + Default (test).* Unchanged closes stay in the denominator of percentage measures but count as neither advances nor declines. Suspended and trade-for-trade stocks drop out on the days they aren't trading normally. New listings join moving-average measures only after 50 (or 200) sessions, and the 52-week-high count only after 250. A missing quote means the stock is excluded that day, never counted as unchanged. Use exchange bhavcopy closes adjusted for corporate actions.

**Q181. What exact formula is used for an advance-decline ratio, line, or percentage?**
*Default (test).* On a point-in-time eligible universe, advance/decline means current price relative to the comparable prior reference. A/D ratio is advances divided by declines only when declines >0; otherwise return an explicit undefined/infinite-status result. Prefer also reporting `(advances-declines)/eligible_count`, unchanged and missing counts, and data coverage. Do not replace a zero denominator with 1 or count stale/suspended quotes as unchanged. Maintain separate intraday and closing breadth series.

**Q182. What is the difference between breadth level, breadth momentum, and breadth divergence in the playbook?**
*Default (test).* Level is today's reading against fixed bands, e.g. % above 50-DMA: >60 strong, 40–60 neutral, <40 weak. Momentum is the 5-session change in that reading. Divergence is the benchmark making a 20-session high while breadth makes a lower high (or the reverse at lows). In the playbook, level sets permission, momentum decides upgrades and downgrades, and divergence only blocks an upgrade. Stockbee notes that extremes may matter near turning points (SB-MM2014-R6).

**Q183. How many sessions of breadth improvement are required before risk can be increased?**
*Default (test).* Three consecutive sessions with the 5-day 4% ratio above 1.5 and % above 50-DMA rising, then one permission level up; another 3 such sessions for the next level. No source gives a number (SB-MM2014 open note). Test 2, 3 and 5 sessions and keep the smallest number that doesn't increase whipsaws, i.e. upgrades reversed within 10 sessions.

**Q184. What does the strategy do when index price improves while breadth deteriorates?**
*Default (test).* Don't raise size. Hold permission at its current level, allow Day-0 entries only in the top-ranked candidates, and stop adding follow-through or pyramid positions until breadth confirms. If the divergence lasts 10 sessions, drop one level. This is the same narrow-market rule as Q168.

**Q185. How is breadth measured specifically for the candidate's sector and market-cap group?**
*India fact + Taught + Default (test).* Group stocks by NSE's industry classification (macro-economic sector, sector, industry, basic industry) and by size bucket (large, mid, small, micro). Anurag tracks which sectors' EPs are working, e.g. banks early in a season (MC P5-R10), and PSU banks running in sequence gave a bias (MC P5-R16). Default, for groups of ≥8 stocks: % above 50-DMA, and the share of the group's qualifying gaps in the last 20 sessions that held above the Day-0 low after 5 sessions. Smaller groups use their parent sector's reading.

**Q186. Are breakouts holding, or are most new highs failing within a defined number of sessions?**
*Default (test).* Each day, take the stocks that made a 60-session closing high 10 sessions earlier and count how many still close above that breakout level. ≥60% holding = breakouts are working; <40% = they are failing. Record it daily alongside the other breadth measures. Stockbee's count of 13% moves over 34 sessions serves a similar purpose over a longer horizon (SB-MM2014-R3).

**Q187. What proportion of recent qualifying EPs has followed through, and how is follow-through defined?**
*Taught + Default (test).* Taught anchors: ~80% of earnings gap-ups fail (DD P4-R31), and 4–5 working EPs validate a season (MC P5-R4). Default definitions: qualifying = gap ≥3% with the universe filters met. Followed through = the Day-5 close is above the Day-0 close and no close has been below the Day-0 low. Track the last 20 qualifying events: ≥35% = favourable, 20–35% = normal, <20% = poor. Re-anchor these bands on your own measured base rate.

**Q188. Are stopped entries, failed events, and stocks that eventually recover being counted separately?**
*Taught + Default (test).* They should be, with three separate tags per event: (a) your entry was stopped out; (b) the event failed (a close below the Day-0 low within 5 sessions); (c) the stock later recovered (a high above the Day-0 high within 40 sessions). DCB Bank stopped most traders on Day 0 yet recovered (MC P6-R22, P6-R24); "the entry failed, not the stock" (MC P7-R19); and an EP comes as a family of setups (MC P3-R25). Breadth uses (b), entry review uses (a), and follow-through and reset planning use (c).

**Q189. Does intraday breadth add useful information beyond the prior day's closing breadth?**
*Default (test).* Unknown. NSE shows live advances and declines, and Chirag already uses the market's open to set the gap cut-off (DD P2-R36). Test: record universe A/D at 9:30 and 10:00 for each Day-0 trade and check whether it explains outcomes beyond the prior close's breadth. Keep it only if it changes the Day-0 failure rate by ≥10 percentage points across ≥100 trades.

**Q190. What happens if market breadth is strong but sector breadth is weak, or vice versa?**
*Taught + Default (test).* Anurag keeps a bias toward the season's working theme but overrides it when a better EP appears elsewhere (DD P3-R39, Anurag [?]); a sector theme can supply the bias for an open entry (MC P5-R16). Default matrix: both strong = full; market strong, sector weak = normal confirmation entries, no anticipation entries; market weak, sector strong = selective, sector leaders only; both weak = no new Day-0 trades, follow-through only.

**Q191. How are breadth thresholds selected without seeing the subsequent trades used to evaluate them?**
*Default (test).* Set thresholds before looking at outcomes. Use percentiles of each breadth series from a training window (e.g. 2015–2021), freeze them, and test on later data (2022 onward), updating once a year walk-forward. Limit each measure to 2–3 thresholds and record every variant you try, because testing many configurations inflates results (Bailey et al., in the bank's source list). Stockbee's US formulas don't give Indian thresholds (SB-MM2014 open note).

**Q192. What action follows each breadth state, and does that action improve net expectancy or drawdown?**
*Default (test).* States and actions: Strong → full; Neutral → reduced; Weak → selective; Washout extreme (down-4% count in its top 5% of days) → no new positions, but watch for a breadth thrust, since extremes can mark turns (SB-MM2014-R6). Test by replaying the same trade list with and without the rule. Keep it only if net expectancy rises, or max drawdown falls by ≥20% while total R falls by no more than 10%.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** eligible constituent snapshot, adjusted references, current prices, freshness, and denominator coverage.
- **Decision:** Store advances, declines, unchanged, missing, suspended, and newly eligible counts separately. Compare like-for-like universes across sessions.
- **Acceptance check:** A/D division by zero and sparse sector groups need explicit states. Corporate actions and stale prices must not produce false breadth thrusts or washouts.
