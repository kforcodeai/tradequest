## 30. EMAs, RSI, VWAP, and other indicators

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The sources make EP entries on pure price. They use moving averages only for context (above and clearing key EMAs) and as trail and pyramid references. RSI, VWAP, MACD and the rest are not taught, and each must earn its place by cutting failed trades in a controlled test.

**Q481. What decision does each indicator change that raw price, volume, and risk information do not already resolve?**
*Taught.* Very few. Intraday entries and trails are decided "on pure price", without volume or RVOL (DD P5-R16, P3-R3; MC P7-R27). Each moving average they keep changes one decision:
- Chirag's key EMAs are a selection preference: price above them, clearing them at once, not approaching from far (MC P3-R36–R38).
- The 1-min 10 MA marks a trail or pyramid level (MC P6-R15, P6-R33).
- The 200 MA is a wall not to gap into (P6-R58).

Chirag's test for any addition: add a factor only if data shows it reduces failed trades (DD P3-R19).

**Q482. Which moving averages are used, and are they exponential or simple on daily, weekly, or intraday data?**
*Taught + Default (test).* Chirag uses EMAs but gives no periods (MC P3-R36). The replays name:
- a 1-min 10 MA (MC P6-R15);
- "the 10" for pyramids and entries (P6-R33, P6-R42), apparently daily;
- a 10 DMA (DD P3-R50);
- the 200 MA (MC P6-R58).

None of these four is called exponential or simple. Qullamaggie trails breakouts on the 10- or 20-day MA (Q-SETUPS2021-R5). Default: daily 10, 20 and 50 EMAs plus the 200 SMA, and a 1-min 10 EMA intraday. Fix these before any testing.

**Q483. Does the rule depend on price above a moving average, its slope, alignment, or distance from it?**
*Taught.* Position and distance, not slope or alignment. Chirag: prefer price above key EMAs, clearing them immediately on the breakout, and avoid stocks attacking an EMA "from a distance" (MC P3-R36–R38). A participant would consider Persistent only if it gapped above all MAs including the 200 (MC P5 ~2:15:38). Slope enters only indirectly: avoid strong uptrends and downtrends, and prefer mild uptrends and bases (MC P3-R2, P3-R3). No alignment rule (10 > 20 > 50) is taught.

**Q484. Can an EP qualify if the gap carries price above several averages that were unfavourably aligned yesterday?**
*Taught + Inferred + Default (test).* Yes. A gap negates prior price action (MC P5-R41). Chirag wants the stock to clear its EMAs "immediately upon breakout" (P3-R37), which a gap above them does. A V-shaped recovery back above the MAs still counts as decent context (P5-R38). There are two limits. A gap that runs into the 200 MA and sticks won't break it in one go (P6-R58). A stock approaching from far below after a steep fall should be avoided (P3-R38; Netweb, MC P3 ~1:06:43). Default: qualify only if the Day-0 open is above the daily 10, 20 and 50 EMAs and the 200 is not within 3% overhead.

**Q485. When is an average overhead a useful supply reference, and when is it only a lagging consequence of old prices?**
*Taught + Inferred + Default (test).* A participant treats the 200 MA as a wall a gap won't clear in one go (MC P6-R58). Anurag argues that old levels matter only through holders' memory, and only while those holders' costs and positions are unchanged; on a gap day, new buyers and sellers make the flow (MC P5-R6, P5-R7). Inferred: an overhead average matters when it sits on a price shelf where trapped holders wait, such as a prior breakdown zone. Default test: compare Day-5 outcomes for gaps that open within 3% below the 200 with gaps that open clear of it.

**Q486. How much extension from a moving average is acceptable, and is it normalised for volatility?**
*Taught + Default (test).* The sources measure extension against ADR, not distance from an MA. Skip a stock when its prior move and first-candle move are large relative to its ADR (MC P7-R10). Qullamaggie keeps the stop within about 1–1.5 times ADR or ATR (Q-EP2021-R3). After 2–3 big bars, a stock is in the "extension category" (MC P6-R29). No number is given. Default: extension = (entry ÷ daily 20 EMA − 1) ÷ ADR%, with ADR% the 20-day average of (high ÷ low − 1). Flag anything above 4 as extended, and test the 2–6 range for Day-5 expectancy.

**Q487. Are moving averages selection filters, entry triggers, trailing exits, or different tools for different phases?**
*Taught.* Different tools in different phases:
- Selection: above and clearing key EMAs (MC P3-R36, P3-R37); avoid gaps into the 200 (P6-R58).
- Day-0 trail: below the breakout bar, but not to cost while a pullback to the 1-min 10 MA is still possible (P6-R15).
- Pyramids and later entries: a shakeout or pullback to the 10 (P6-R33, P6-R42).
- Buybacks: don't wait for a "10 DMA catch-up" (DD P3-R50).
- Exits: Qullamaggie gives several MA-based exits for EPs (Q-SETUPS2021-R8).

The Day-0 entry never uses an MA; its trigger is the first-bar price.

**Q488. How are insufficient history and unstable moving averages handled for recent listings?**
*Taught + Default (test).* Recent IPOs stay on the list even with no previous-quarter result (Rubicon; MC P6-R59), and an "IPO base" is a valid context (Waaree RTL; MC P4 ~1:35:26). For a stock new to NSE, its earlier BSE history still counts (MC P4-R26). Default: use the BSE history where it exists. Otherwise, with fewer than 200 sessions, mark the 200 as N/A. Judge context on the listing-day high and low, the IPO base, and only the EMAs that have at least twice their period of data.

**Q489. Is RSI used for momentum strength, exhaustion, ranking, or an entry veto?**
*Default (test).* None of the sources uses RSI. Chirag's rule applies: add an indicator only if data on all the failed EPs shows it reduces failures (DD P3-R17, P3-R19). Default: don't use RSI in live trading. If you research it, test it first as a tie-breaker for ranking, never as a veto, because EPs are sharp momentum events by design.

**Q490. Does an “overbought” RSI filter remove profitable momentum EPs, and what does a controlled comparison show?**
*Default (test).* Unknown; the sources don't test it. On 100+ Day-0 EP signals, compute daily RSI(14) at the prior close and at entry. Compare expectancy (net R) and the share of big winners (≥5R) between RSI >70 and RSI ≤70. A filter fails if it removes more than 20% of the ≥5R winners, because the edge lives in the 3–6 trades that make the year (DD P5-R20). Fix the threshold before looking at the results.

**Q491. What RSI period and timeframe are used, and are thresholds fixed before evaluation?**
*Default (test).* None is taught. If you test RSI, use daily RSI(14) at the prior close, with the 70 and 80 thresholds written down before the test runs. Confirm on one out-of-sample season, such as the next results quarter. Anything tuned after seeing results is a new hypothesis.

**Q492. Does RSI divergence have incremental predictive value for this setup after trend and extension are considered?**
*Default (test).* The sources don't address it, and on Day 0 it is unlikely to matter: Anurag says the pre-result pattern becomes irrelevant once new information arrives (DD P4-R36). Test it only as a multi-day exit tool. After Day 5, does a bearish daily divergence predict a lower 10-day forward return once ADR extension (Q486) and distance from the 20 EMA are controlled for? Use 100+ events.

**Q493. Is session VWAP or an event-anchored VWAP used, and what trading session and volume data define it?**
*Default (test).* The sources don't use VWAP; their Day-0 reference is the breakout-bar low (DD P5-R9). If you test it, use session VWAP from the 9:15 continuous session, built from exchange tick or 1-min data. Decide in advance whether the pre-open auction volume is included, since data vendors differ. For multi-day holds, use a VWAP anchored at the Day-0 open. Record which vendor computed it.

**Q494. Does a VWAP reclaim require subsequent acceptance, and what invalidates it?**
*Inferred + Default (test).* The nearest taught idea is the reclaimed pullback: the strongest sign that demand is sustaining, and the trigger for raising the stop (MC P7-R16, P7-R21). Default: a VWAP reclaim counts after 3 consecutive 1-min closes above VWAP followed by a new high above the pre-dip high. A 5-min close back below VWAP, or a new low below the dip, invalidates it. Test this against the plain pullback-reclaim rule before using it.

**Q495. Do volume profile, MACD, ADX, Bollinger Bands, or other additions improve decisions enough to justify their complexity?**
*Taught + Default (test).* The sources offer no evidence that they do. Chirag rejects RVOL as "absolute rubbish" and rejects delivery % (DD P3-R3, P3-R18). Anurag says RVOL never helped him (MC P7-R27). Both prefer to strip out "supportive" decision points (DD P3-R20). Default: adopt an addition only if, tested out of sample on all failed EPs plus the winners (DD P3-R17), it cuts losers by at least 20% while keeping at least 90% of the ≥5R winners.

**Q496. What remains of the strategy's performance when each indicator is removed one at a time?**
*Default (test).* Run an ablation test on 100+ trades. The baseline is the full rule set. Remove one indicator rule at a time (the EMA filter, the 200 MA wall, the 10 MA trail, any added RSI or VWAP rule) and keep everything else fixed. Report the change in net expectancy, maximum drawdown, trade count and number of ≥5R winners. If removing a rule moves expectancy by less than one standard error, drop the rule. The simpler system wins.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** indicator formula, adjustment basis, timeframe, warm-up, session inclusion, and available completed bars.
- **Decision:** Store EMA/SMA choice explicitly; the source saying “MA” does not establish either. RSI momentum is distinct from relative performance against an index.
- **Acceptance check:** A live daily RSI/MA value differs from its completed daily value. Missing long history is not a favourable signal; indicator additions require a defined decision and an ablation study.
