## 39. Reliability, expectancy, and statistical uncertainty

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

EP has a low win rate but high expectancy, and a few large winners make the profit. So "reliable" should mean positive net expectancy with an honest confidence interval, not a high win rate, and proving that takes roughly 150 or more independent trades.

**Q625. Does “reliable” mean a high win rate, positive net expectancy, predictable execution, limited drawdown, or reproducible decisions?**
*Taught + Default (test).* It means positive net expectancy after costs, with the 95% CI's lower bound above 0, plus decisions someone else could reproduce. Win rate is not the goal.
- **Chirag:** positive RR is the only edge, and 30–40% win rates are normal (DD P3-R21, DD P3-R22).
- **Anurag:** engineers a 70–80% win rate with tight stops and a fast move to breakeven (DD P4-R32), yet still relies on the 10–15% of trades that are big winners (DD P5-R18).
- **Stockbee:** another trader should be able to reproduce the setup (SB-SETUP2014-R3).

Track drawdown separately (topic 42).

**Q626. What are net expectancy, average winner, average loser, median outcome, and the full distribution of R outcomes?**
*Default (test).* Measure everything in R, net of costs:
- **Expectancy:** E = ΣR_i ÷ n.
- **Average winner:** the mean of all trades above +0.2R.
- **Average loser:** the mean of all trades below −0.2R.
- **Median:** likely near 0, because 40–50% of Anurag's trades end at breakeven (DD P5-R18).
- **Distribution:** a histogram with bins below −1.2, −1.2 to −0.8, −0.8 to −0.2, −0.2 to +0.2 (scratch), +0.2 to +2, +2 to +5, and above +5R.

The bins below −1.2R show gaps through stops. The right tail is the edge.

**Q627. How are scratches classified when costs turn a nominally breakeven exit into a small loss?**
*Default (test) + India fact.* Classify every trade by net R. A scratch is any exit within ±0.2R after all charges: brokerage, STT, exchange fees, stamp duty and GST, taken from the contract note (check the current rates). Keep scratches in the expectancy at their real, small negative value. For example, if charges plus slippage come to 0.2% of value on a 2% stop, each "breakeven" costs about −0.1R. Anurag calls a breakeven "many times a win" (DD P4-R35). In the accounts it is a small loss.

**Q628. Is win rate measured per entry attempt, completed trade, catalyst event, or entire position sequence?**
*Default (test).* Report all four, each labelled. Use per entry attempt (each fill and its exit) as the main figure. As a second figure, use per catalyst event, summing all attempts on one EP: DCB's stop-out and re-entry count as one event (MC P6-R24). The sources' own numbers measure different things:
- "~80% of earnings gap-ups fail" counts events across all gaps (DD P4-R31).
- The "70–80% win rate" counts trades, with breakevens as wins (DD P4-R32).
- "30–40 losers per 100" implies a 60–70% win rate (DD inconsistency 5).

**Q629. Can a high reported win rate coexist with negative expectancy because losses are much larger than wins?**
*Inferred.* Yes. Styles built on breakevens inflate the win rate. For example, if 75% of trades make +0.3R and 25% lose −1.5R (through gaps past the stop and slippage), the result is 0.225 − 0.375 = −0.15R per trade. Anurag's win-rate hack (DD P4-R32) only pays if the few big winners exist and full −1R losses stay rare: 10–15 per 100 in his figures (DD P5-R18). Always report the average loser in R, gaps past the stop included.

**Q630. Can a low reported win rate remain viable because a few large winners dominate the payoff?**
*Taught.* Yes. The breakeven win rate is 1 ÷ (1 + b), where b is the average win divided by the average loss. With 30% of trades winning +4R and 70% losing −1R, the result is 1.2 − 0.7 = +0.5R per trade. Anurag calls EP "low-win-rate, high-expectancy" (MC P6-R18). Chirag says 30–40% is normal and that Qullamaggie makes money at about 30% (DD P3-R22, ~1:09:49). The risk is psychological: Anurag avoids such styles because they put him in "a negative loop" (DD P4-R33).

**Q631. What fraction of profits comes from the largest one, five, or ten events?**
*Default (test) + Taught.* Concentration = the sum of R from the top k events ÷ total net R, for k = 1, 5 and 10. For EP, expect the top 5 to exceed 100% of net profit, leaving the other trades slightly negative in total. Anurag says 3–6 of his 30–40 yearly trades make the year (DD P5-R20), and he targets 2–4 big winners a season (DD P5-R19). Report concentration every season. A figure this high is normal for the style, but it means you can't skip trades: missing one big winner can erase the year.

**Q632. How much of the apparent edge remains if the largest winners are missed or their fills worsen?**
*Default (test).* Run two stress tests:
1. **Remove winners:** drop the top 1, 3 and 5.
2. **Worsen fills:** make each entry 0.5% worse on a 2% stop (−0.25R per trade), and miss 30% of the fastest winners. Anurag expects to miss entries that open with 5–6 straight green bars (DD P5-R2).

Illustration: in the topic 42 distribution, 100 trades at +0.30R include about 40R from five +8R trades. Without those five, expectancy falls to about −0.1R. If test 2 leaves E at or below 0, the edge depends on execution speed, which is what both speakers say (DD P3-R24, DD P4-R41).

**Q633. What uncertainty interval surrounds expectancy and win rate given the number of reasonably independent observations?**
*Default (test).* Report the observation unit and dependence structure before an interval. A Wilson interval describes a binomial win-rate estimate only under suitable independence assumptions. For expectancy, use event/date/sector-aware block resampling and sensitivity to rare winners, not an iid bootstrap presented as automatically robust. Small numbers of seasons yield unstable tail estimates. Any calculation such as `(1.96*s/target_error)^2` is an illustrative iid approximation, not a universal required sample or a guarantee of significance.

**Q634. How are dependence within a sector, stock, trading day, or results season reflected in uncertainty estimates?**
*Default (test).* Trades on the same day, in the same sector or in the same season are not independent. A weak market makes many gaps fail at once (DD P1-R12), and themes run in sequence (MC P5-R16). Two ways to allow for this:
- **Cluster bootstrap:** resample whole trading days or season-weeks, not single trades.
- **Effective sample size:** n_eff = n ÷ (1 + (m − 1)ρ), where m is the average number of trades per cluster and ρ is the within-cluster correlation of R. For example, 120 trades in clusters of 3 with ρ = 0.3 give n_eff = 75.

**Q635. What is the difference between the probability of an initial stop-out and the probability of a net losing event?**
*Default (test) + Taught.* They measure different things, so track both:
- **P(initial stop-out):** trades that exit at the original stop ÷ attempts. Anurag says only 10–15 trades in 100 take the full −1R, and in about 80% of cases the first burst lets him raise the stop (DD P5-R17, DD P5-R18).
- **P(net losing event):** events whose summed R, across all attempts and re-entries, is below −0.2R ÷ events.

One EP can produce a stop-out followed by a profitable re-entry (MC P7-R19, MC P6-R24). Size from the first figure; judge the setup by the second.

**Q636. What are typical and adverse holding periods, time to first favourable movement, and capital tied up per unit of return?**
*Taught + Default (test).* The sources describe different feedback and holding horizons (DD P4-R34; MC P7-R35). Measure time to first favourable threshold, MAE, median/adverse holding duration, and capital locked. For capital efficiency use net rupee P&L divided by the time integral of gross capital committed, with units and cash constraints stated. Summing R from differently sized attempts and dividing by rupee-days is not directly a monetary return metric. Separate intraday resolution from overnight capital usage.

**Q637. How do results vary by subtype, liquidity group, market regime, and catalyst without splitting the sample too finely?**
*Default (test).* Split on at most two dimensions at a time, and keep at least 30 trades (or 20 events) per cell. Pool any cell with fewer. Possible dimensions:
- **Subtype:** Day-0 earnings gap, non-earnings gap, follow-through, failure reset (MC P3-R42–R47).
- **Liquidity:** turnover tercile.
- **Regime:** EPs working, or "gap and trap" (MC P5-R4).
- **Catalyst type.**

Use partial pooling: shrink each cell's E toward the overall mean by the weight n ÷ (n + 30). Treat any cell that differs from the whole by less than its own CI as noise.

**Q638. What evidence shows a filter improves outcomes rather than merely identifying a fortunate historical subset?**
*Taught + Default (test).* Chirag's test is to apply the filter to all the failed EPs, not to winners. Volume failed it, because the failed EPs had volume too (DD P3-R6, DD P3-R17). Add a factor only if data shows it cuts failures (DD P3-R19). Procedure:
1. On out-of-sample seasons, compare E for trades the filter passed against trades it rejected.
2. Count the winners it would have removed.
3. Run a placebo: 1,000 random filters with the same pass rate.

Keep the filter only if it beats at least 95% of the placebos and removes no more than one of the top 5 winners.

**Q639. What economic and statistical deterioration would justify concluding that the edge has weakened?**
*Default (test).* Watch three kinds of signal:
- **Statistical:** rolling 40-trade net expectancy below 0, and a CUSUM of R falling 10R below its peak.
- **Economic:** slippage plus charges averaging above 0.15R, or fewer than 2 big winners (5R or more) in a season, against Anurag's target of 2–4 (DD P5-R19).
- **Base rate:** the share of 3%+ earnings gaps that work. Anurag's "~80% fail" implies about 20%, and he says it has held for about 3 years (DD P4-R31). If it falls below 10% for two seasons, assume the edge has weakened.

Any two signals together trigger a research review (topic 42).

**Q640. What claim about reliability is justified by the evidence, and what stronger claim would exceed it?**
*Inferred.* Justified: "Over N trades in S seasons, net expectancy was +x R (95% CI a to b). The top 5 events supplied y% of the profit. Execution was live / paper / backtest." With fewer than about 150 trades, say "consistent with an edge, not proven." Each of these claims goes too far:
- "A 70–80% win-rate system."
- "20% a quarter": this is Anurag's target, not a forecast (DD P5-R19).
- "The backtest proves EP works": the speakers say EP can't be coded (DD P1-R21), and their own statistics are self-reported and unaudited.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** net cash/R distributions, independent event clusters, sample coverage, and rejected-opportunity outcomes.
- **Decision:** Report uncertainty and dependence, not only win rate. Self-reported 80% gap failure or a high scratch-inclusive win rate is not a calibrated prior.
- **Acceptance check:** Check sensitivity to missing the largest winners, unresolved exits, and different scratch definitions. Do not label a parameter validated because a cell contains an arbitrary minimum number of trades.
