## 42. Drawdowns, losing streaks, compounding, and survival

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

EP pays through a few big winners among many scratches, so long flat stretches and whole losing seasons are normal. Size for gaps and for losses that come in clusters, and fix the rules for cutting and restoring risk before a drawdown starts. Note that Anurag argues against cutting risk every 10% down.

**Q673. What counts as a drawdown: realised balance decline, marked-to-market equity decline, or loss relative to a previous peak?**
*Default (test).* Use the marked-to-market equity drawdown from its running peak: DD_t = 1 − E_t ÷ max(E_s, s ≤ t), where E is equity with open profits valued at the closing price. Track the realised drawdown too, but make decisions on the marked-to-market figure, because open profit is part of open risk (DD P5-R38). Record both depth (%) and duration (days from one peak to the next). Adjust for deposits and withdrawals (Q686).

**Q674. What depth and duration of drawdown are plausible given the strategy's payoff distribution and clustered opportunities?**
*Default (test).* The illustration used across topics 39 and 42 is shaped on Anurag's breakdown of 100 trades (DD P5-R18); it is not his actual data:

| Share of trades | Outcome |
|---|---|
| 12% | −1.1R |
| 25% | −0.5R |
| 48% | −0.1R |
| 10% | +2R |
| 5% | +8R |

That gives E ≈ +0.30R and SD ≈ 1.9R. Simulated at 35 trades a year, the median maximum drawdown is about 5R and the 95th percentile about 10R. Over 100 trades, the figures are about 8R and 15R. At 0.5% risk, that is 4–8% of equity, and clustered losses could double it. Because 3–6 trades make the year (DD P5-R20), 6–9 months without a new equity high is normal. For your own figures, run a block bootstrap of whole seasons of your trades (10,000 paths) and plan for 1.5× the 95th percentile.

**Q675. What losing streak remains unsurprising when trades are dependent and the estimated win rate is uncertain?**
*Default (test).* Estimate streaks from a declared net-loss definition and simulate sequences preserving event/day/sector dependence and changing regimes. Report the distribution of longest streaks, uncertainty in the loss rate, and the effect of rare large losses. An iid logarithmic approximation may be a teaching illustration, but adding an arbitrary 50% does not model dependence. Review limits should follow mandate tolerances and validated scenarios, not an unsourced multiplier of an illustrative percentile.

**Q676. How does the account behave if the next season contains no large winners?**
*Default (test).* With no big winners, the scratches and small losses slowly drain the account. In the illustration, a 35-trade year with no +8R trade loses a median of about 4R; the 5th percentile is about 11R. At 0.5% risk, that is −2% to −5.5%. The chance of no big winner in 35 trades is about 17%. It's survivable only if risk stays small. Anurag still takes every trade, because 3–6 make the year (DD P5-R20), and "gap and trap" seasons do happen (MC P5-R4). Plan for one such year in five.

**Q677. What happens if a large adverse gap arrives before the strategy has built any profit buffer?**
*Default (test) + India fact.* Tight stops make positions large. At 0.5% risk with a 2% stop, one position is 25% of equity (MC P4-R36). A 15% overnight gap down then costs 3.75% of equity (7.5R), and a locked 20% lower band costs 5% (10R). Until there is a profit buffer (say, the season's first +10R):
- cap the overnight carry of any new position at 15% of equity;
- carry only positions whose stop is at cost-plus.

Stockbee notes that his sizing assumes no large adverse gap (SB-RISK2014-R5).

**Q678. How do fixed-rupee risk and fixed-fractional risk change exposure during gains and losses?**
*Inferred + Default (test).* Fixed-fractional risks a fixed % of current equity; fixed-rupee risks a fixed ₹ amount. Example: ₹20 lakh at 0.5% risk, i.e. ₹10,000 a trade.

| Equity | Fixed-fractional risk | Fixed-rupee risk |
|---|---|---|
| ₹16 lakh (after −20%) | ₹8,000 | ₹10,000 (0.625%) |
| ₹30 lakh (after +50%) | ₹15,000 | ₹10,000 (0.33%) |

Fixed-fractional shrinks risk in a drawdown and compounds it in gains; fixed-rupee does the reverse. Stockbee says to keep the equity figure in your sizing tool up to date (SB-RISK2014-R6). Chirag's "fixed rupee stop" is a per-share stop distance, not a rule for account risk (DD P4-R24).

**Q679. How does repeated percentage loss change the percentage recovery needed to regain the prior equity peak?**
*Inferred.* Required gain = 1 ÷ (1 − d) − 1, where d is the drawdown:

| Drawdown | Gain needed to recover |
|---|---|
| 10% | 11.1% |
| 20% | 25% |
| 30% | 42.9% |
| 50% | 100% |

Losses compound. Five −4% losses leave 81.5% of equity (−18.5%), which needs +22.6% to recover. At 0.5% risk, 20 full −1R losses in a row leave 90.5%.

**Q680. What definition of ruin matters: insolvency, margin failure, breach of a tolerable drawdown, or inability to continue?**
*Your call + Default (test).* In unlevered cash equities, insolvency isn't the risk; operational ruin is. Pick one definition:
- a drawdown you can't tolerate, e.g. −25% from peak;
- equity too small to size positions in liquid names;
- losing the will or the time to continue.

Anurag treats drawdowns as part of the game for small accounts of ₹50 lakh or less (DD P5-R32, DD P5-R33). A trader who lives off the account needs a tighter drawdown limit. Write the definition down; ruin probability is measured against it.

**Q681. What assumptions underlie any simulation of ruin probability, and how are fat tails and correlated losses represented?**
*Default (test).* State each assumption:
1. **R distribution:** from your own trades, bootstrapped by season, not drawn as independent trades.
2. **Fat tails:** add losses from gaps through stops at a rate taken from your overnight history, e.g. 2% of overnight trades losing 5R–10R.
3. **Correlation:** sector clusters lose together, so resample days or weeks as blocks.
4. **Parameter uncertainty:** for each path, draw the win rate and payoff from within their confidence intervals.
5. **Rules:** the sizing rule and the risk-cut schedule, as actually applied.

Report P(hitting the ruin line within 3 years), not a single figure from a normal model.

**Q682. What risk-reduction schedule is precommitted, and how is it tested against the danger of missing the recovery?**
*Taught (conflict) + Default (test).* The sources pull in different directions:
- **Anurag:** cutting risk at every 10% down optimises for drawdowns, not upside (DD P5-R34); "drawdown is a feature" (DD P5-R32).
- **Stockbee:** varies risk with market conditions and accumulated gains (SB-RISK2014-R7).

Default schedule, starting from 0.5% risk:
- −8% from peak: cut to 0.35%.
- −15%: cut to 0.25%, with no new overnight carries.
- −20%: stop and review.

Test it on bootstrapped paths against constant risk. Compare median final equity, 5th-percentile equity and time to recover. Keep the schedule only if it improves the 5th percentile without lowering the median by more than 10%.

**Q683. What evidence permits risk to be restored after a drawdown rather than increasing size to recover faster?**
*Default (test) + Taught.* Restore risk one step at a time, when either:
- +5R net has been realised since the cut, or
- the latest 20 trades show net expectancy of 0 or better, with at least 90% process adherence (planned entry, stop and size followed).

Never go above baseline risk to win losses back. Anurag says the confidence to take more risk comes from having recovered from drawdowns before (DD P5-R35); it is earned, not assumed.

**Q684. Can unrealised gains be used as a risk buffer without ignoring that they are already part of current equity?**
*Taught + Default (test).* Open profit is already equity, so risking it is real risk. Anurag defines open risk as capital risk plus profit risk (DD P5-R38). He says to scale by risking open profit rather than capital (DD P5-R39), yet also never to leave 7–8R of open profit unprotected (DD P4-R8). Default:
- risk no more than 50% of a position's open profit;
- keep total open risk (capital plus profit) at or below 6% of equity.

Above either limit, hedge or trim (DD P3-R48, DD P4-R1).

**Q685. If a Kelly-style sizing calculation is considered, how sensitive is it to uncertain edge, tails, and estimation error?**
*Default (test).* Kelly sizing maximises expected log wealth under a specified return distribution; μ/variance is only a small-risk approximation under restrictive assumptions. Discrete event payoffs, costs, leverage constraints, dependent losses, and gaps require the actual distribution and a solvency constraint. Neither an estimated 8% fraction nor “twice Kelly gives zero growth” is a universal rule here. Uncertain edge and unseen tails make it unsuitable as an automatic risk allocator; retain mandate-defined caps and stress limits.

**Q686. How do withdrawals, capital additions, and changing liquidity capacity alter the intended compounding path?**
*Default (test) + Taught.* Measure returns time-weighted, so that deposits and withdrawals don't distort them.
- **Withdrawals:** shrink the compounding base. Plan them from realised gains, after a season rather than during one.
- **Additions:** raise position size only at the next review.
- **Capacity:** Anurag says liquidity, not setups, limits scaling (DD P1-R17). Default: keep each position at no more than 5% of the stock's expected Day-0 traded value in the first hour. When 25% of equity exceeds that for most candidates, cut the position % rather than move into thinner names.

**Q687. What equity floor and operating reserve must remain intact for the strategy to continue?**
*Your call + Default (test).*
- **Personal reserve:** keep 6–12 months of living costs, and any tax due, outside the trading account.
- **Strategy floor:** the point where the plan stops, e.g. 75% of the season's starting capital.
- **Season reserve:** keep 20–30% of buying power free in the season's last ~10 days for new EPs (MC P5-R9, DD P5-R27).

For learning, Anurag uses a ₹1–5 lakh account that won't affect your life (DD P3-R36).

**Q688. Which outcomes trigger a temporary pause, a research review, or permanent retirement of a variant?**
*Default (test).*
- **Pause (one week, paper trading only):** −10R in 20 trades, 3 rule breaks in a week, or any incident where a position was left unprotected.
- **Research review:** rolling 40-trade net expectancy below 0; a season with fewer than 2 trades of 5R or more (Anurag targets 2–4, DD P5-R19); or a losing streak longer than 1.5× the simulated 95th percentile.
- **Retire the variant:** after at least 100 trades over at least 3 seasons, if the upper bound of expectancy's 95% CI is below +0.1R, or if it lost money in 3 straight seasons.

Retire only that variant, not EP as a whole.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** unitised marked equity, actual costs, withdrawals, tail scenarios, and clustered losing sequences.
- **Decision:** Measure depth and time underwater on flow-adjusted NAV. A mark at a stop is not a realised equity floor; simulate no-big-winner seasons and untradeable tails.
- **Acceptance check:** No arbitrary dependence multiplier or Kelly approximation establishes safe size. Recovery rules must be mandate choices evaluated against strategy opportunity cycles.
