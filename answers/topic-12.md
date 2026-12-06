## 12. NIFTY volatility, India VIX, and usable volatility ranges

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

No source uses India VIX or NIFTY volatility for EPs, and India VIX measures expected large-cap index volatility rather than small-cap or stock risk, so use volatility mainly to size overnight and gap risk, with percentile bands that are all *Default (test)*.

**Q193. Which risk is the volatility filter intended to control: opening gaps, intraday whipsaws, overnight shocks, or broad market stress?**
*Inferred + Default (test).* Overnight shocks and broad market stress. Day-0 entries are stock-specific, and their intraday whipsaw is handled by the 1-minute entry and tight stop (MC P7-R29, DD P5-R9), not by an index filter. Carried positions are exposed to market-wide gap-downs, and the stop arithmetic assumes no large adverse gap (SB-RISK2014-R5). Default: use the volatility filter to set size and to permit overnight carries, not as a Day-0 veto.

**Q194. Are India VIX, NIFTY ATR as a percentage of price, and realised return volatility treated as different measures?**
*India fact.* Yes. India VIX is a forward-looking, annualised implied volatility computed from NIFTY near- and next-month option prices, for the next 30 calendar days. NIFTY ATR% is a backward-looking average of daily true range, gaps included, as a % of price. Realised volatility is the annualised standard deviation of past returns. They can diverge sharply: VIX tends to rise ahead of scheduled events such as the Budget or election results while realised volatility is still low.

**Q195. What formula, lookback, sampling frequency, and annualisation convention define realised volatility?**
*Default (test).* RV20 = √252 × the standard deviation of ln(Ct ÷ Ct−1) over the last 20 sessions: close-to-close, daily sampling, NSE trading days only. √252 is the usual convention; whatever you pick, use it consistently. Log RV60 as well for context. Compute both on the NIFTY 50 and on your primary benchmark (NIFTY Smallcap 250, Q161).

**Q196. What formula and lookback define NIFTY's average true range and ATR percentage?**
*Default (test).* True range = max(H − L, |H − Cprev|, |L − Cprev|), where Cprev is the prior close. ATR14 = Wilder's 14-session smoothing of true range. ATR% = ATR14 ÷ close × 100. Compute it at each close for NIFTY 50 and for the small-cap benchmark.

**Q197. How are overnight gaps measured separately from intraday high-low ranges?**
*Default (test) + India fact.* Store opening gap as `open/reference_close-1` and intraday range as `(high-low)/declared_reference`, using comparable corporate-action bases. Distinguish matched auction open from first continuous trade and official close from last trade. Not every security has the same auction result or continuous-session length. Use an effective-dated [session profile](india-market-reference.md#sessions); historical percentile gaps describe observed risk, not a bound on future losses.

**Q198. Are volatility conditions measured at the prior close, before entry, or continuously during the trade?**
*Default (test).* Set permission and size from the prior close (India VIX close, RV20, ATR%). Between 9:15 and 9:30, check only the benchmark's opening gap (Q167). During the trade, manage with stock-level stops, not VIX. One exception: if India VIX rises ≥15% intraday, open no new positions for the rest of the day.

**Q199. Is an absolute volatility band useful, or are historical percentiles more stable across market regimes?**
*Default (test).* Compare both absolute readings and trailing percentiles; neither is universally more stable. Percentiles make regimes comparable within a stated reference window but can conceal structural changes. Compute the rank against observations ending before the current reading, and record the window and available count. No absolute India VIX band is established here as favourable for Indian EPs; retain it as an empirical question with out-of-sample evaluation.

**Q200. Which exact volatility buckets will be compared, and why were those boundaries chosen?**
*Default (test).* Three buckets on the 1-year percentile: low (below the 20th), normal (20th–80th) and high (above the 80th), plus a separate "spiking" flag when India VIX rises ≥20% in 5 sessions. The boundaries are set before testing and split days roughly 20/60/20, so the extreme buckets still collect enough trades. Don't fine-tune them after seeing results.

**Q201. What are win rate, expectancy, drawdown, and stop slippage in each bucket?**
*Default (test).* Report net opportunity and trade expectancy, counts, dependence-aware intervals, equity drawdown, and execution slippage for each predeclared bucket. Stop slippage in R uses frozen initial R0, not a changing entry-minus-trailed-stop denominator that may become zero or negative. Retain unfilled and deferred exits as unresolved/censored observations rather than dropping them. Fixed sample targets do not make a bucket reliable; uncertainty and rare-event concentration still govern interpretation.

**Q202. Does the direction or speed of change in India VIX matter more than its level?**
*Default (test).* Unknown. Hypothesis: for gap risk, speed matters more than level, because shocks arrive with a fast rise. Test the 5-session % change in India VIX against the next day's benchmark gap and against the overnight R of your carried positions. Use the change as the "spiking" flag (Q200) if it predicts adverse gaps better than the level does.

**Q203. How does low but rapidly rising volatility differ from high but declining volatility?**
*Default (test).* Low but rising fast means stress is building while positions are still sized for calm: drop one permission level, and take no new overnight carries until the rise has stalled for 3 sessions. High but declining is a post-stress recovery; breadth thrusts and EP follow-throughs often start here (a hypothesis, consistent with extremes near turns, SB-MM2014-R6). Allow reduced size there, and upgrade on breadth (Q183).

**Q204. What if India VIX appears calm while mid-cap and small-cap realised volatility is elevated?**
*India fact + Default (test).* India VIX comes only from NIFTY 50 options, so it can stay calm while mid and small caps are volatile. Default: size on whichever reading is riskier, the India VIX percentile or the RV20 percentile of NIFTY Smallcap 250 (or the median RV20 of your universe). If small-cap RV20 is in its top 20% while VIX is normal, treat the regime as "high".

**Q205. Is there a lower volatility region where insufficient follow-through makes the setup unattractive?**
*Inferred + Default (test).* No source shows one. An EP brings its own liquidity and linearity (MC P5-R40), so low index volatility needn't hurt it. Default: set no lower cut-off. Test the low bucket's 20-session R and add a cut-off only if its expectancy is below zero across ≥30 trades.

**Q206. Is there an upper volatility region where gap and execution risks overwhelm the expected edge?**
*Default (test).* Probably: at extremes, gaps can jump past stops and break the risk arithmetic (SB-RISK2014-R5). Default: when India VIX or small-cap RV20 is above its 90th percentile and the benchmark is below its 50-DMA, take no new overnight carries, and take Day-0 trades at half risk with the stop at cost by 11:00 (MC P6-R20). Test whether average stop slippage in this region exceeds 0.5R.

**Q207. Which combinations of volatility and breadth justify full size, reduced size, alternative entries, or no trade?**
*Default (test).* Breadth (topic 11) sets the base level; volatility can only lower it, never raise it. Strong breadth with low or normal volatility = full. Strong breadth with high volatility = reduced. Neutral breadth with low or normal volatility = reduced. Neutral breadth with high volatility = selective, follow-through entries only. Weak breadth = selective at most. Weak breadth with a VIX spike = no new trades.

**Q208. How often must any proposed favourable NIFTY volatility range be revalidated, and what would invalidate it?**
*Default (test).* Revalidate every results season, as the masterclass repeats its deep dive each quarter (MC P1-R4), with a full review each year. Drop a "favourable" range if its out-of-sample expectancy falls below the unfiltered average for 2 consecutive seasons, or if its 90% interval includes zero after ≥30 trades.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** VIX as_of, chosen index bars, ATR definition, realised-volatility lookback, and reference percentile window.
- **Decision:** Keep implied calendar-horizon volatility separate from realised trading-session volatility and from stock-specific range. No VIX range is validated by these notes.
- **Acceptance check:** Test a shock while small-cap volatility diverges from NIFTY. Percentile windows end before the observation being ranked, and intraday updates cannot leak into prior-close decisions.
