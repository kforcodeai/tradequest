## 49. Qullamaggie article: precise implementation checks

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The blog notes record Qullamaggie's numbers (≥10% gap, a full day's volume in 15–20 minutes, 1/5/60-minute opening-range entries, a session-low stop within 1–1.5 ATR) but not his formulas or baselines, so each check below is a test you must define and run on Indian data.

**Q785. How would a 10% gap filter change Indian candidate coverage across volatility and circuit-band categories?**
*Default (test).* Measure it; this repository does not establish how many Indian candidates a 10% gap filter would remove. Compare point-in-time candidate coverage, costs, attainable fills, event outcomes, and net portfolio returns across predeclared gap bands and volatility/band categories. A fixed-band upper lock may make a qualifying percentage move unexecutable. Qullamaggie's source threshold is one coherent US variant, not evidence for an Indian exclusion rate.

**Q786. How is reaching an ordinary full day's volume within 15–20 minutes distinguished from high same-time RVOL?**
*Inferred + Default (test).* Qullamaggie's condition (Q-EP2021-R1) compares cumulative volume at minute 15–20 with an average full day's volume, so the ratio must reach 1.0. Same-time RVOL compares volume by minute 15 with the average volume by minute 15 on earlier days. RVOL can read 10× while the stock is still well short of a full day. The local teachers reject both as selectors: failed EPs show high early volume too (DD P3-R6, P3-R11; MC P7-R27). The notes don't say which average Qullamaggie uses.

**Q787. Which pre-event volume baseline is used when testing that early-session participation condition?**
*Default (test).* The notes don't give one for Qullamaggie; Q-EP2021-R1 says only "an ordinary full session". Bonde's 2010 scan uses a 100-day average (SB-EP2010-R2), and his 2014 flow a 50-day average that excludes today (SB-FLOW2014-R2, R6). Default: median daily volume, and ₹ turnover as Chirag prefers (DD P3-R15), over the 50 sessions ending the day before the announcement, with earlier result days excluded. Test 20-, 50- and 100-day versions and report all three.

**Q788. What precisely defines a 60-minute opening range on the Indian charting platform, including session-alignment effects?**
*Default (test) + India fact.* Define a literal elapsed 60-minute opening range over continuous-session trades in `[session_open, session_open+60 minutes)`, then permit a trigger only afterwards. Keep chart-provider hourly bars separate because their boundaries and auction inclusion may differ by instrument, settings, and version. Do not assert a universal TradingView alignment. Special or late-opening sessions use their actual profiles. An auction print need not equal the first continuous trade. [IN-SESSION](india-market-reference.md#sessions).

**Q789. How is an initial stop limited to 1–1.5 ADR or ATR calculated without mixing rupees and percentages?**
*Default (test).* Keep both sides of the comparison in the same unit. Either:
- **Percent:** stop distance % = (entry − stop) ÷ entry × 100, and ADR% = the 20-day mean of (high ÷ low − 1) × 100; or
- **Rupees:** stop distance in ₹ against ATR(14) in ₹.

The stop passes if it is ≤1.5 × ADR% (or ≤1.5 × ATR in ₹). Qullamaggie sets the cap (Q-EP2021-R3), but the notes don't say which ADR formula he uses. Locally, Anurag's flat ≤2% stop, with no buffer for low-ADR stocks (MC P7-R29, P7-R30), is often tighter than 1 ADR.

**Q790. How are high-sales-growth companies without profits evaluated separately from profitable earnings-surprise candidates?**
*Taught + Default (test).* Qullamaggie says strong sales without profits can qualify (Q-EP2021-R6). Stockbee's young-EP screen also leads with revenue growth ≥39% (SB-YOUNG2025-R2). Chirag reads the chain revenue → operating profit → EPS, and favours loss-makers turning profitable (MC P2-R5, P2-R16). Default: tag them as two subtypes and compare outcomes separately before pooling:
- **revenue-led loss-maker:** revenue up ≥25% QoQ and losses narrowing;
- **profit surprise:** the EPS chain.

**Q791. What evidence supports trading a sector-led gap when no company-specific announcement can be found?**
*Taught + Default (test).* Qullamaggie lists sector-driven events among EP catalysts (Q-EP2021-R5). The local sources support peer read-across: Dodla Dairy → Parag and Hatsun, and Mazagon reviving after Cochin (DD P3-R41, P3-R44). Chirag also trades plain gaps with no earnings behind them (DD P2-R46, P2-R47). To use it, search NSE/BSE announcements that day for the stock and its 3–5 largest peers. Log the event as "sector gap, no filing" and test that subtype separately on ≥50 events.

**Q792. How is insufficient historical intraday or catalyst data recorded without inventing an entry or explanation?**
*Default (test).* Give every event three explicit status codes:
- filing found / not found;
- 1-minute data available / not available;
- entry reconstructable / not.

If 1-minute data is missing, record only the daily outcome and leave the event out of entry tests. The Qullamaggie notes list missing historical data as an open research task (Q-EP2021 open). The local notes already mark unconfirmed replay stocks with [?] (DD overview, Gaps); use the same convention.

**Q793. When a one-minute entry is followed by a five-minute add, what caps their combined adverse-gap exposure?**
*Default (test).* The notes don't give a cap. They say only that Qullamaggie sometimes adds at the five-minute high (Q-EP2021-R2). Default: after the add, combined risk to a common stop must stay within the planned 0.5% of equity (MC P4-R36). So either raise the first lot's stop or size the add from the risk budget left over. For overnight holds, also respect Qullamaggie's own limit of ≤30% of equity per instrument (Q-SETUPS2021-R2), because a gap through the stop can lose more than 1R.

**Q794. What predeclared test separates a genuine benchmark-independent catalyst effect from broad-market beta in the chosen examples?**
*Default (test).* The notes don't contain such a test. Declare one before looking at results:
- **Abnormal return** = stock return − β × NIFTY 500 return, with β estimated over the 250 sessions ending 5 days before the event.
- **Horizons:** the Day-0 close, then Days +5, +20 and +60.
- **Control group:** non-event gaps of the same size in similar stocks.

Beta is a real confound here. The article is dated November 2021, so many of its examples probably come from the strong 2020–21 US market, and one of his excerpts refers to an unusually favourable year (Q-TWEETS2021-R3).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** source-specific gap/volume/range definitions, Indian session clock, actual volume curve, and executable sizing.
- **Decision:** Test Qullamaggie’s thresholds as one coherent hypothesis, not a universal replacement for local variants. Normal-day volume and same-time RVOL remain different.
- **Acceptance check:** A one-minute entry plus a later add must share event and portfolio budgets. Chart hourly alignment and ATR/ADR unit conversion are explicit configuration, not assumed provider behaviour.
