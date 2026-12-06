## 46. Expert disagreements, source quality, and transferring rules

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Most disagreements in the sources come from different markets, dates and holding objectives, so keep each rule tagged with its origin and test it on Indian data before calling it your own.

**Q737. What is the primary source, publication date, market, and holding objective behind each borrowed rule?**
*Taught + Inferred.* Tag every rule with these four fields. Examples:
- Stockbee EP article (SB-EP2010): 12 Feb 2010, US, swing trades with exits targeting 20%+.
- Stockbee process flow (SB-FLOW2014): 30 Jul 2014, US, extended-hours buying allowed.
- Qullamaggie EP article (Q-EP2021): 2 Nov 2021, US, trend holds exited on moving averages (Q-SETUPS2021-R8).
- Masterclass (MC): Indian Oct–Nov results season, from Day-0 velocity trades to magnitude carries.
- Deep dive (DD): India, recorded ~May 2026.

The blog README says rule IDs are "reported teachings", and differing rules stay attached to their dated versions.

**Q738. Is a statement an exact trading rule, a ranking preference, an illustrative example, or a retrospective explanation?**
*Taught.* The sources often say which. Chirag calls ATH and void ranking preferences, not filters (MC P3-R35). Gaps above 10% are "less preferred" (MC P3-R50), the IPO window is loose (MC P2-R47), and "no rule is hard-coded" (MC P3-R48). The ≥3% gap is the one stated qualifier (MC P1-R9). Stories such as Trent's 7x, BSoft and Ixigo are retrospective, and Anurag warns that Trent-like charts breed survivor bias (DD P2-R19). Tag each rule with one of the four types before you use it.

**Q739. Does a rule come from the expert directly, a moderator, a commenter, a summary site, or an unverified attribution?**
*Taught + Inferred.* Many masterclass rules come from participants, not the two experts:
- Anish's 12.5% → 25% scale-in (Anurag: "I don't do it, but nice", MC P4-R39);
- Vishwa's 9:15 open entries (MC P5-R1);
- Mayank's base-depth point (MC P6-R53);
- a participant's insider-buying warning (MC P6-R55).

In the deep dive, the drawdown segment is attributed to Anurag only with [?] (DD P5-R32–R39), and Chirag's 1R trail comes from Nakul quoting his tweet (DD P4-R16). Torres's Substack is a secondary summary (WW-EP2026-R3). Weight them in this order: stated by the expert, endorsed by the expert, participant, summary.

**Q740. Is an older public description still the version being adopted, and what evidence documents later revisions?**
*Taught.* Several revisions are on record:
- Chirag says "we" used Bonde's 30% EPS filter and later dropped it (MC P2-R3).
- Anurag calls copying the US "30% growth + neglect" rule an early error (DD P2-R5).
- Giving good EPs extra room was Anurag's "earlier approach" (MC P7-R34).
- Bonde's stop moved from a two-day pre-entry low in September 2010 replies (SB-EP2010-R6) to the event-day low in a January 2017 reply (SB-FLOW2014-R5).

Adopt the latest dated version and keep the older one as history.

**Q741. How do Stockbee's and Qullamaggie's definitions differ from the Indian-market definitions in the local material?**
*Taught.*
- **Gap size.** Qullamaggie: ≥10% (Q-EP2021-R1). Stockbee 2010: a day gain of ≥8%, or ≥$5 (SB-EP2010-R2). Stockbee 2014: ≥4% intraday or ≥2% pre-market (SB-FLOW2014-R1, R2). Local: ≥3%, down to 2–2.5% on weak opens, with 3–10% kept (MC P1-R7, P6-R45; DD P2-R36).
- **Volume.** Qullamaggie wants a full normal day's volume in 15–20 minutes; Stockbee wants ≥3× average. The locals drop volume: "RVOL is absolute rubbish" (DD P3-R3).
- **Growth.** Stockbee wants ≥100% earnings growth in uncovered stocks (SB-EP2010-R3). Chirag uses no hard cut-off (MC P2-R3).
- **Neglect.** It appears in all of them, but Anurag says the US version doesn't fit India (DD P2-R5, P2-R7).

**Q742. Should a larger-gap definition used in one market be tested unchanged, scaled for volatility, or treated as another subtype?**
*Default (test).* Treat it as a subtype and test it in parallel. Run the Indian event database (MC P1-R10–R17) in three gap buckets:
- 3–10%, the local default (MC P6-R45);
- ≥10%, Qullamaggie's threshold (Q-EP2021-R1);
- gap ÷ 20-day ADR ≥2, a volatility-scaled version.

Compare expectancy after costs for each. The locals skip 15–16% gaps such as Thyrocare and 20%-circuit opens (MC P6-R1, P6-R45). India fact: many stocks carry 5% or 10% price bands, so a ≥10% rule removes most of the local sample.

**Q743. What evidence resolves the difference between prioritising strong volume confirmation and using price alone for the live trigger?**
*Taught + Default (test).* Chirag's evidence is that every failed EP also had high volume in its first 5–10 minutes, so volume didn't separate winners from failures (DD P3-R6, P3-R17). Qullamaggie wants a full day's volume within 15–20 minutes (Q-EP2021-R1), and Bonde's scans need ≥3× average volume (SB-FLOW2014-R2). To settle it, take ≥200 Indian Day-0 events, winners and failures alike. Compute volume in minutes 1–15 ÷ 20-day average daily volume. Then test whether a threshold raises expectancy after costs on a held-out season. Chirag's own rule: add a factor only if data shows it cuts failures (DD P3-R19).

**Q744. What evidence resolves the difference between a low-of-day stop and a tight fixed-percentage or breakout-bar stop?**
*Taught + Default (test).* Qullamaggie (Q-EP2021-R3) and Bonde's 2017 reply (SB-FLOW2014-R5) use the session low, and Qullamaggie caps it at ~1–1.5 ATR. Anurag rejects the day's low in India: it sits 4–6% away and "destroys the math", so he uses ≤1.5–2% or the breakout-bar low (DD P5-R6, P5-R9). The masterclass still used day-low stops on red-first-bar opens, where the low was ~1.5% away (MC P6-R2, P6-R3). To settle it, take the same entries and compare R-expectancy and 20-day outcomes under three stops (day low, 2% flat, breakout-bar low), with size adjusted to hold risk at 0.5%.

**Q745. What holding objective explains differing advice on quick breakeven protection versus giving a position more room?**
*Taught.* The objective decides it:
- **Velocity** (no bias, many trades): raise the stop to cost fast, with no capital at risk by ~11:00 (MC P6-R20). Anurag's "win-rate hack" works the same way (DD P4-R32).
- **Magnitude or hybrid** (bias, conviction, or a fund manager's mandate): keep the original stop and carry overnight (MC P5-R24, P6-R26).
- **Chirag:** breakeven at 1R, because he wants size and speed and is always fully invested (DD P4-R18, P4-R30).
- **Qullamaggie:** trails with moving averages (Q-SETUPS2021-R8).

Never mix them: managing like velocity and then holding like a hybrid gets you stopped out (MC P6-R27).

**Q746. What is lost when an entry rule from one trader is combined with the stop and exit rules of another?**
*Inferred.* Each trader's parts are calibrated to each other. Anurag's tight 1-minute entry is what makes a ≤2% stop possible: "a tight stop is a function of a tight entry" (MC P7-R29). Some combinations that break:
- Qullamaggie's 60-minute opening-range entry (Q-EP2021-R2) with a 2% stop invites shake-outs.
- Anurag's entry with a day-low stop cuts size to ~12.5% (MC P4-R36).
- The breakout partial-exit rule applied to EPs is something the notes warn against (Q-SETUPS2021-R8).

Test any hybrid as a new system.

**Q747. Are performance claims independently verifiable, or are they self-reported experience and selected examples?**
*Taught + Inferred.* None of them is independently verifiable. Anurag's 80% failure rate, 70–80% win rate and per-100-trade breakdown are his own data, not shown (DD P4-R31, P4-R32, P5-R18). Qullamaggie's 100M → 40–50M drawdown and ~1,200 trades a year are Anurag's recollection, marked [?] (DD P5-R37, ~2:15). Bonde's and Qullamaggie's personal outcomes were not audited (SB-RISK2014 review finding), and Qullamaggie's study is winner-selected (Q-EP2021 open). Treat all of them as hypotheses until your own data agrees.

**Q748. What complete sample would be needed to test a claim that most gaps fail or that a specific win rate is achievable?**
*Default (test).* First define "failure", for example a stop hit before +2R, or a Day-0 close below the open. Then collect every NSE gap ≥3% on a results day over ≥8 quarters, traded or not; expect several hundred events. With n = 400, the 95% interval on an 80% rate is about ±4 points. To test a 70–80% win rate, record ≥100 of your own trades under one fixed management rule, since Anurag quotes per 100 trades (DD P5-R18). Don't confuse the two "80%" figures, which measure different things (DD inconsistencies #4).

**Q749. Are US extended-hours entries, volume units, short-interest data, and ownership measures available or comparable in India?**
*India fact + Taught.*
- **Extended hours:** none in Indian cash equities. There is only the 9:00–9:08 pre-open call auction and the 9:15 open, and Chirag says US processes built on pre- and after-market data don't port (DD P3-R16).
- **Volume units:** US scans count shares, and the notes flag their units as unverified (SB-EP2010-R2). Chirag says to use ₹ turnover, not shares (DD P3-R14, P3-R15).
- **Short interest:** India has no US-style short-interest report for cash stocks. The nearest proxies are NSE securities-lending (SLB) data and F&O open interest; check current NSE data.
- **Ownership and float:** quarterly shareholding patterns (promoter, FII, DII, public) on NSE/BSE give the public float.

**Q750. What evidence is required before a local adaptation is presented as tested rather than attributed to the original expert?**
*Default (test).* Four things:
1. A written rule with its formula and units.
2. A test on Indian data not used to design it, e.g. design on two seasons and test on the next two.
3. Results after costs, with sample size and a confidence interval.
4. A label change from "attributed to X" to "tested locally, version n, date".

Until then it stays "source-described". The blog README says the same: test an adaptation separately before treating it as a rule.

**Q751. When credible sources disagree, can both be conditionally correct because their objectives and constraints differ?**
*Taught.* Yes, and the sources say so themselves. Anurag says every management choice makes you "an idiot" in some scenario (DD P2-R24), and every style has its "poison" (MC P6-R28). Chirag says to pick the "devil" you can live with (DD P4-R17). Examples:
- Chirag's 30–40% win rate and Anurag's 70–80% hack both rest on reward-to-risk (DD P3-R22, P4-R32).
- The tiered stops of Chirag's US trader suit a large account protecting gains; "don't cut at every 10% down" suits a small account (DD P5-R34).

Record the condition under which each one holds.

**Q752. How will unresolved disagreements be retained as explicit research questions rather than silently choosing the most appealing answer?**
*Default (test).* Keep a disagreement register. Each row holds both positions with citations, the condition that might decide between them, the test, and the default to use meanwhile. Seed it from the two inconsistencies files, for example:
- when to move the stop to cost (MC P6-R20 vs P7-R19);
- largest gaps first vs only 3–10% (MC P3-R49 vs P6-R45);
- day-low stop vs a tight stop.

Review it after each quarterly deep dive (MC P1-R4). Delete a row only when a test closes it.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** claim ID, speaker, source locator, publication/receipt/effective dates, and conflict group.
- **Decision:** Retrieve the exact relevant variant instead of voting across contradictory rules. Missing public access, missing local notes, and an undefined rule are different limitations.
- **Acceptance check:** A confident synthesis cannot resolve a source conflict. Every adopted choice needs a policy record and validation status independent of provenance.
