## 38. Backtesting, experiment design, and avoiding false discovery

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

A backtest can only test a coded stand-in for EP, because Anurag says the edge is "deliberately impossible to code". So pre-register the hypothesis, keep every failed gap in the data, model 1-minute fills pessimistically, and count every variant you try.

**Q609. What hypothesis is being tested, and what result would reject it before the data is examined?**
*Default (test).* Write it down, dated, before opening the data. For example: "H1: Day-0 longs above the first-minute high, on post-market results gaps of 3–10%, in ₹1,000 cr–₹2 lakh cr stocks, with a stop of 2% or less and the stop moved to cost at 1R, have net expectancy above 0 after costs." Reject it if, after at least 150 trades, the upper bound of the 95% CI is below +0.1R, or if the lower bound is still below 0 after 250 trades. Chirag's order is purpose first, then process (MC P1-R1). Anurag calls EP "deliberately impossible to code" (DD P1-R21), so a rejection rules out the coded version, not discretionary EP.

**Q610. Does the historical sample include failed, delisted, suspended, renamed, and illiquid stocks as well as surviving winners?**
*Taught + Default (test).* It must. Chirag's method is to collect all the failed EPs, not cherry-picked winners (DD P3-R17). Behind every Trent, "99 other charts" consolidated and sank (DD P2-R19). *India fact:* NSE and BSE publish a daily bhavcopy that lists every symbol traded that day, including ones delisted since. Build the event list from those files. Map symbol changes and mergers through exchange circulars, and flag suspended or trade-for-trade names rather than deleting them. As a check, count the events whose symbol no longer trades. If that count is zero, the sample has survivorship bias.

**Q611. Are the stock universe, filings, expectations, and tradability conditions reconstructed as they existed at each date?**
*Default (test) + India fact.* Use the values as they stood on each date:
- **Market cap:** from the D−1 close, not today's, for the ₹1,000 cr floor (MC P1-R42, DD P2-R37).
- **Status:** the stock's price band, ASM/GSM status and trade-for-trade status on that date.
- **Results:** date and time from the exchange announcement, using Chirag's Event Calendar match (MC P1-R11–R16), with post-market releases kept apart from during-market ones (MC P1-R5).

Consensus estimates are sparse in India (DD P2-R6), so don't backfill "surprise" from later data. Store every field with an as-of timestamp. A field without one is a look-ahead risk.

**Q612. What intraday resolution is needed to model the actual trigger, stop, and sequence of price movements?**
*Taught + Default (test).* Day-0 entries need 1-minute bars at least. The trigger is the first-minute high and the stop is 1.5–2% away (MC P4-R28, MC P7-R29, DD P4-R38, DD P5-R5). For the first 5 minutes, tick data or 15–30-second bars are better. Anurag says a 30-second chart is valid (DD P3-R29). Daily bars can test follow-through and failure-reset entries (MC P3-R43–R47), but only with a worst-case rule for what happened inside each bar. A Day-0 rule tested on daily data doesn't test the Day-0 entry.

**Q613. If a bar contains both entry and stop prices, how is their unknown ordering handled conservatively?**
*Default (test).* Assume the worst order. If one bar holds both the trigger and the stop, book a fill at the trigger plus slippage and an exit at the stop minus slippage, i.e. −1R plus costs. If a bar holds both the stop and the 1R trail level, assume the stop came first. Then re-run 10–20% of these trades on tick or second data to see how pessimistic the rule was, and report both results. Never settle an ambiguous bar in the strategy's favour.

**Q614. How are unfilled limits, spread, partial execution, market impact, and gaps through stops represented?**
*Default (test).* A touch, one-tick trade-through, opening print, or unlock print does not prove a full executable fill. Model spread, available opposing size, queue/latency assumptions, partial fills, and remaining quantity. A stop-limit can stay unfilled; a market-style stop can execute worse than its trigger. Use explicit conservative fill scenarios when depth is unavailable and report sensitivity, including deferred exits across locked circuits. Never assume a one-minute volume participation cap alone proves queue access.

**Q615. Does the simulation respect simultaneous signals, limited capital, margin, attention, and the chosen prioritisation order?**
*Taught + Default (test).* Simulate the portfolio, not single trades. Encode these limits:
- **Margin:** Anurag can place about 3–4 bids a day (MC P7-R7).
- **Attention:** 6–8 tiles, of which 3–4 get real focus (MC P7-R23, MC P7-R31).
- **When full:** stay with what you hold (MC P7-R17).
- **Priority:** a fixed order written before the test, e.g. gaps of 3–10% first, then the earliest trigger.
- **Size:** from equity on that date, at 0.5% risk (MC P4-R36).

Report how many signals were skipped for capital or attention. If it's more than 30%, the priority rule drives the results and needs a test of its own.

**Q616. How many alternative rules, thresholds, indicators, and subtype definitions have been tried on the same data?**
*Default (test).* Keep a research ledger. Log every rule, threshold, indicator and subtype definition run on the data, with its date and result, including the ones you dropped. N is the number of distinct configurations you evaluated, and each grid point counts as one. Without a ledger, assume N is large. Chirag's thresholds are deliberately soft (a 2.5–3% gap; "nothing is a hard-coded rule", MC P3-R48). So a grid over gap size, stop and breakeven level easily passes 50 configurations.

**Q617. How are selection bias and repeated experimentation accounted for before declaring a successful configuration?**
*Default (test).* Log every strategy and parameter trial, including discarded variants. Use chronological evaluation, overlap-aware grouping, and a truly untouched final period; quantify degradation under nearby parameters and missed large winners. Multiple-testing procedures need their assumptions stated. A universal t≥3 threshold or an expected-maximum approximation is not sufficient evidence of an edge, especially with dependent and heavy-tailed event returns. Use appropriate selection-bias diagnostics, such as those discussed by Bailey et al., alongside economic validation.

**Q618. Are training, validation, and final evaluation periods separated chronologically in a way appropriate to the experiment?**
*Default (test).* Split by results season, in time order. For example: seasons up to 2021 to develop the rule, 2022–2023 to validate it, and 2024 onward as a final test used only once. Chirag's own study covered 2017–2022 (MC P1 ~0:07:52). Use walk-forward: re-fit one season at a time, with a one-season gap between blocks so trades and pullback entries can't straddle a boundary. Random K-fold isn't appropriate, because it mixes future seasons with past ones.

**Q619. How are overlapping trades, repeated events in the same stock, and sector-wide episodes prevented from leaking across evaluation groups?**
*Default (test).* Group data so that related trades stay in one fold:
- **Seasons:** put whole results seasons in one fold, because events cluster heavily: 60–65% of results land in the last ~10 days (MC P5-R9).
- **Same stock:** keep all of a stock's events in a season in the same fold, including follow-throughs and re-entries (MC P6-R24).
- **Sector episodes:** treat each as one group, such as PSU banks running in sequence (MC P5-R16) or the defence and PSU themes (DD P2-R13).
- **Overlaps:** drop any trade whose holding period crosses a fold boundary.

**Q620. Does the rule work across nearby parameter values, or only at one unusually precise setting?**
*Default (test).* Test the neighbours:
- **Gap floor:** 2.5%, 3%, 3.5% and 4% (MC P3-R48).
- **Stop:** 1.5%, 2% and 2.5% (DD P5-R5, MC P7-R29).
- **Breakeven trail:** 1R, 1.5R, 2R and 3R (DD P4-R20).

Accept the rule only if net expectancy is positive in at least 80% of the neighbouring cells and no adjacent cell falls below half the chosen cell's value. Chirag's breakeven test works this way: keep 1R if about 90% of trades work as well with it (DD P4-R23). A lone peak in the grid is overfit.

**Q621. What happens when one market regime, one results season, or one exceptionally profitable stock is removed?**
*Default (test).* Run leave-one-out three ways:
- drop each results season;
- drop each regime, e.g. the weak Feb–Mar 2023 market (DD P1-R12);
- drop the single best stock.

Require positive net expectancy in every leave-one-season-out run and with the best stock removed. Expect it to turn negative when the top 5 winners go, because 3–6 trades make Anurag's year (DD P5-R20). Report that result rather than hiding it.

**Q622. What simple benchmark and simpler version of the strategy must the more complicated version outperform?**
*Default (test).* Use three benchmarks:
1. **Index:** the NIFTY Smallcap 250 or Midcap 150 total return over the same days capital is in use.
2. **Simplest EP rule:** buy every 3–10% post-results gap in the universe at the first-minute high, with a 2% stop and an exit at the Day-5 close. No discretion.
3. **Random control:** on the same days, the same number of random liquid stocks, with the same stop and exit.

The full version must beat benchmark 2 by at least 0.1R per trade net, and the 95% CI of that difference must stay above zero.

**Q623. What forward paper-trading and small live-trading evidence is required after historical testing?**
*Default (test) + Taught.*
1. **Paper:** one full season of timestamped forward paper trades, at least 20. Log the trigger time, the intended fill and the screen price.
2. **Small live:** real money for 1–2 seasons and at least 30 trades. Anurag suggests a ₹1–5 lakh account that won't affect your life (DD P3-R36), and says execution speed takes 2–3 quarters of practice (DD P3-R34).
3. **Scale-up:** only if live slippage is no worse than the backtest assumed and live expectancy falls within the backtest's 95% CI.

**Q624. Which conclusions remain provisional because the available data cannot model the intended execution accurately?**
*Inferred + Default (test).* Treat these as provisional until live data confirms them:
- first-minute fills and queue position (*India fact:* a pre-open call auction from 9:00 to 9:08, then continuous trading from 9:15);
- stops inside the fast bars of the first five minutes;
- discretionary filters such as neglect, bias and context (EP is "impossible to code", DD P1-R21);
- delayed EPs (DD P1-R10, DD P1-R13);
- exits from a locked lower band;
- any result that rests on fewer than about 5 trades.

Label each conclusion "backtest only", "paper-confirmed" or "live-confirmed".

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** point-in-time universe, feature availability, session-rule versions, chronological splits, and execution assumptions.
- **Decision:** Separate discovery quality, selection quality, and fills. Purge overlapping outcome/holding windows across splits and retain a genuinely untouched final period.
- **Acceptance check:** A 20-session label near a split boundary leaks future information unless overlap is handled. One-minute data or a traded-through price alone cannot establish opening queue priority.
