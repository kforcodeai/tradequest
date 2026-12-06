## 10. Overall market regime and permission to trade

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The videos set no market filter (a weak market can stall an EP, yet a stock holding up in a falling market builds conviction), so the regime rules below turn Stockbee's situational awareness into *Default (test)* permission levels measured on the small- and mid-cap universe you actually trade.

**Q161. Which benchmark best represents the opportunity universe: NIFTY 50, a broader index, or a size-specific index?**
*Default (test).* Match the benchmark to actual point-in-time market-cap and sector exposure. A ₹1,000 crore–₹2 lakh crore screen does not imply that every candidate is a small cap, so NIFTY Smallcap 250 is not automatically the primary benchmark. Compare NIFTY 50, NIFTY 500, the relevant size indices, and a reproducible universe-weighted series. Choose and freeze the regime benchmark before evaluation, while retaining broad-market and sector diagnostics. Index choice is a research decision, not an exchange fact.

**Q162. How are uptrend, downtrend, range, recovery, and unstable transition regimes defined before trades are selected?**
*Default (test).* Classify at the prior close, on the primary benchmark (Q161). Uptrend: close > 50-DMA > 200-DMA, with the 50-DMA rising over 20 sessions. Downtrend: close < 50-DMA < 200-DMA, with the 50-DMA falling. Recovery: after a ≥10% drawdown, close back above the 50-DMA while the 50-DMA is still below the 200-DMA. Range: 50-DMA slope within ±1% over 20 sessions. Unstable transition: ≥3 closes crossing the 50-DMA in 15 sessions (this overrides the others). Stockbee asks for a daily assessment but sets no numerical boundaries (SB-SA2019-R1 and its open note).

**Q163. Does the market filter use price, moving-average slope, swing structure, breadth, volatility, or a fixed combination?**
*Default (test).* A fixed combination, set before the season. Score three inputs at −1, 0 or +1: trend (Q162 price and slope rules); breadth (share of the universe above its 50-DMA and the 4% up/down counts; SB-MM2014-R2, R6); and EP feedback (how many recent qualifying gaps followed through; MC P5-R4). Total ≥2 = full; 0 to 1 = reduced; −1 = selective; ≤−2 = none (levels in Q172). Volatility (Q199) can only lower the level. Swing structure enters only through the "unstable" flag.

**Q164. What is the strategy's measured expectancy in each market regime?**
*Default (test).* The sources give none. Tag every trade, and every qualifying gap you didn't take, with the regime at the prior close. Expectancy per regime = mean R per trade; also record win rate, average win and loss in R, and a bootstrapped 90% interval. You need ≥30 trades per regime. At 30–40 EP trades a year (DD P5-R20) that takes years, so pool live trades with a rules-based replay of all ≥3% gaps. Decision: cut size in any regime whose interval sits wholly below zero.

**Q165. Does the setup need broad market support, or can selected catalysts work independently?**
*Taught + Inferred.* Both happen. Anurag: a weak market can stall an EP whose catalyst isn't strong enough to overcome the pressure on liquidity; it may need "a market push and a sentiment push" (Trent, Feb–Mar 2023; DD P1-R12). Yet Ixigo held up while the market corrected, and that built more conviction than the gap itself (MC P6-R36). Inferred: strong catalysts can work alone, but a weak market lowers the hit rate. No speaker uses the market as a veto; Stockbee does vary risk with market conditions (SB-RISK2014-R7).

**Q166. What evidence is required to trade a long EP during a declining market?**
*Taught + Default (test).* Taught evidence: the stock holds up or rises while the market corrects (MC P6-R36); buyers pay higher prices and holders already at 15–20% profit don't sell (MC P6-R37); EPs have been working this season (MC P5-R4). Default for a downtrend regime: Day-0 entries only on a gap ≥5% that clears its base high, at half risk, with the stop at cost by 11:00 (MC P6-R20). Carry overnight only if the stock closed in the top third of its day's range while the benchmark closed red.

**Q167. How does an index gap down change a stock-specific gap-up decision?**
*Taught + India fact + Default (test).* Chirag lowers the gap cut-off on a negative open: "2% on a bad day ≈ 3% on a good day" (DD P2-R36). Inferred: a stock gapping up against a falling index shows its own demand. India fact: indicative opening prices are visible during the 9:00–9:08 pre-open call auction, before the 9:15 open. Default: if the benchmark opens ≤−1%, use a 2% gap cut-off, keep the same trigger and stop, take no anticipation (9:15 market-order) entries, and cap new Day-0 positions at 2.

**Q168. What if NIFTY is rising while the trader's small-cap universe is falling?**
*Default (test).* Follow the small-cap benchmark, because that is what you trade (Q161). NIFTY rising while small caps fall is a narrow market: set permission to "reduced" at most, prefer the larger names (₹10,000 cr+) within your universe, and don't raise size until the small-cap index and universe breadth turn up. Stockbee counts breadth on the stocks he trades, not on an index (SB-MM2014-R1).

**Q169. How does a failed market breakout or repeated intraday reversal affect new entries?**
*Default (test).* The videos don't address it. Stockbee's situational awareness turns such observations into tighter protection or fewer new positions (SB-SA2019-R2). Default triggers: the benchmark breaks a 20-session high and closes back below it within 3 sessions, or ≥3 of the last 5 sessions open up and close in the bottom third of the range. Response: drop one permission level for 5 sessions, take no anticipation entries, and have Day-0 stops at cost by 11:00 (MC P6-R20).

**Q170. Are recent EP failures an independent market signal or simply evidence of poor selection?**
*Taught + Default (test).* Vishwa treats whether EPs are working this season as major context; in bad seasons expect "gap and trap" (MC P5-R4). Anurag's base rate is ~80% of earnings gap-ups failing (DD P4-R31), and he warns against judging process by outcome (MC P6-R17). Default test: track the follow-through rate of all qualifying gaps, not only yours (Q187). If the population's rate drops below its long-run level, it's a market signal. If your picks fail while the population works, review your selection.

**Q171. How are market conditions classified early in a results season before enough EP outcomes are available?**
*Taught + Default (test).* Anurag: early in a season you won't have validation; it shows up mid-season (MC P5-R8). Only about a third of results come in the first 20–30 days, and 60–65% in the last ~10 (MC P5-R9). Vishwa waits for 4–5 working EPs before open entries (MC P5-R4). Default: start each season at "reduced" (confirmation entries only), judged on trend and breadth. Move up once ≥10 qualifying gaps have Day-5 outcomes and ≥30% followed through. Watch which sectors work first, as banks did that season (MC P5-R10).

**Q172. What permission levels are used: full size, reduced size, selected variants only, or no new trades?**
*Default (test).* Four levels, built from Stockbee's actions (less exposure, no new positions, tighter protection; SB-SA2019-R2) and the masterclass's 0.5% risk (MC P4-R36). Full: 0.5% risk, all variants, anticipation entries if the season is validated. Reduced: 0.25%, Day-0 confirmation entries and follow-through only. Selective: 0.25%, only top-ranked names (neglected, clearing ATH or base, gap 3–10%), at most 2 new a day, no pyramids overnight. None: manage existing positions only.

**Q173. What exact observations change permission during the session?**
*Default (test).* Only downgrades, never upgrades, during the session. If the benchmark is ≤−1.5% from the prior close by 9:30, or universe advances ÷ declines is <0.5 at 9:45, take no new Day-0 entries after 9:45 and get stops to cost by 11:00. If the benchmark falls 2% intraday after you enter, exit Day-0 positions whose stops are not yet at cost. Judge each decision on what was visible at the time, e.g. at 9:20 (MC P7-R18).

**Q174. Which market events require a temporary pause regardless of the stock's apparent strength?**
*India fact + Default (test).* Pause new Day-0 entries on: Union Budget day; general-election results day; RBI policy days until an hour after the announcement; any day an index-based market-wide circuit breaker triggers (check NSE's current trigger levels); a benchmark open ≤−2%; and exchange or broker outages. Take no new overnight carries into a known binary event (Budget, election result). A stock's strength doesn't override these, because the gap risk is market-wide and stop arithmetic assumes no large adverse gap (SB-RISK2014-R5).

**Q175. How does the permission framework avoid changing after each isolated win or loss?**
*Default (test).* Update permission only after the close, from rolling inputs: the trend state, a 5-session average of breadth, and the follow-through of the last 10 qualifying gaps. Add hysteresis: 3 consecutive qualifying closes to upgrade, 2 to downgrade. Never change level because of your own last trade (MC P6-R17, DD P5-R21). Each evening, write the market view, the plan and an alternative scenario (SB-SA2019-R3).

**Q176. What evidence would show that the market filter removes too many of the strategy's best trades?**
*Default (test).* Shadow-trade every signal the filter blocks, with the same entry and stop rules. Each quarter, compare blocked and taken trades on expectancy and on their share of top-decile winners (≥5R). The filter is too strict if blocked trades show expectancy within 0.1R of taken ones, or hold ≥30% of the top-decile winners. Big winners matter here: Anurag says 3–6 trades make the year (DD P5-R20), and his strongest conviction example came in a falling market (MC P6-R36).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** point-in-time benchmark trend, breadth, volatility, observed EP outcomes, and permission-policy version.
- **Decision:** Resolve permission through one explicit decision table; retain component readings and precedence. Avoid several independently computed full/reduced/selective scores conflicting at entry.
- **Acceptance check:** A downgrade can block new risk without forcing an untested liquidation of every existing trade. Optional early-season uncertainty is distinct from known bad conditions.
