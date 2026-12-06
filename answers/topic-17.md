## 17. Volume, RVOL, participation, and interpretation

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Chirag and Anurag use volume only as a liquidity screen (turnover) and a contra warning, never as entry confirmation or a ranking tool; if you test RVOL anyway, use time-of-day baselines and judge it on every EP, failures included.

**Q273. What question is volume intended to answer: attention, conviction, liquidity, exhaustion, or confirmation?**
*Taught.* In the videos it answers two questions. Liquidity, measured as turnover (DD P3-R10, P3-R15). And a contra warning when volume arrives but price doesn't rise (DD P3-R8, P3-R13). Not confirmation or ranking: "RVOL is absolute rubbish" (Chirag, DD P3-R3 ~1:06:42), though a minute earlier he said "you can look at relative volume" (DD inconsistencies #9). RVOL never helped Anurag (MC P7-R27). Stockbee and Qullamaggie instead treat volume as evidence of unusual participation (SB-FLOW2014-R2, Q-EP2021-R1). Treat this as an open conflict.

**Q274. What distinguishes unusually high share volume from unusually high rupee turnover?**
*Taught + Inferred.* Share volume ignores price; turnover doesn't. Chirag's example: in 2014, ₹8–10 GMR and GVK traded 20–30 million shares a day and passed Bonde's static 9 million, while MRF never would (DD P3-R14 ~1:06:34). So absolute thresholds must be in rupees. Within one stock, share RVOL and turnover RVOL differ only by the price change, roughly the gap size, so the choice matters for floors, not for relative readings.

**Q275. Is relative volume calculated against whole-day volume or against cumulative volume at the same time of day?**
*Default (test) + Taught.* The speakers don't calculate it. If you test it, use the same time of day: RVOL(t) = volume from 9:15 to t ÷ average volume from 9:15 to t over the last 20 sessions. Whole-day comparisons mislead at the open, because the first half hour carries "the bulk" of an EP day's volume (Anurag, MC ~3:23:57) and every results-day stock beats its daily average within 15 minutes (Chirag, DD ~1:03:54).

**Q276. What lookback and averaging method define the RVOL baseline?**
*Taught (others) + Default (test).* The traders Chirag criticises use 20- or 50-day averages (DD ~1:04:03). Stockbee uses a 50-day average that excludes today (SB-FLOW2014-R2, SB-FLOW2014-R6) and, in 2010, 3× a 100-day average (SB-EP2010-R2). Default: the median of same-time-of-day cumulative volume over the 20 sessions ending the day before Day 0. A median resists the spikes that distort a mean (topic 16, Q261).

**Q277. Are the event day and other exceptional days excluded from the baseline where appropriate?**
*Taught + Default (test).* Stockbee's average excludes today (SB-FLOW2014-R6). Default: also exclude earlier result days, days with a move >8% and days with a block deal, so the baseline describes an ordinary session. If fewer than 15 clean days remain in the 20, extend the window to 30 sessions.

**Q278. Does the calculation separate opening-auction volume from continuous-session volume consistently?**
*India fact + Taught + Default (test).* Pre-open auction volume counts in the day's volume, and many charts fold it into the first 9:15 bar, which makes that bar look huge. Chirag calls the first 2–3 minutes' volume "fake" (DD P3-R4). Default: store auction quantity separately, start time-of-day baselines at 9:15 continuous trading, and treat every baseline day the same way.

**Q279. How are late openings, special sessions, holidays, and incomplete trading days handled in volume comparisons?**
*India fact + Default (test).* Exclude from baselines: Muhurat and other special sessions, days with exchange outages or extended hours, and shortened sessions. For a stock that opened late after a halt, suspension or relisting, measure elapsed time from its first actual trade, not from 9:15. Use the exchange's holiday and special-session circulars, as Chirag does for date matching (MC P1-R15).

**Q280. How misleading can projected full-day volume be during the first few minutes?**
*Taught + India fact + Default (test).* Straight-line extrapolation is unreliable because participation is strongly time-dependent. Session length also varies by security and date under [CAS and special-session rules](india-market-reference.md#sessions), so 375 minutes is not universal. Use a historical cumulative participation curve matched by venue, session type, and elapsed continuous-trading time; report prediction uncertainty. Actual cumulative volume and same-time RVOL remain separate from any full-day forecast.

**Q281. What minimum observation window makes an intraday volume estimate useful for this particular trigger?**
*Taught + Default (test).* None fits the Day-0 trigger. The sources buy in minutes 1–5 (DD P3-R12), while a useful volume read needs ~15 minutes or more, and Chirag says waiting 15 minutes "won't make any difference" (DD P3-R7). Qullamaggie's ideal is a normal full session's volume within 15–20 minutes (Q-EP2021-R1). Default: no volume window for the opening trigger. For later entries (9:30 onward, or Day 2), test same-time-of-day RVOL over at least 15 minutes.

**Q282. Does requiring a volume confirmation improve outcomes enough to offset later entries and missed trades?**
*Default (test) + Taught.* The sources say no (DD P3-R12, P3-R17; MC P7-R27). Test it: take every qualifying Day-0 gap over 3–4 seasons (aim for ≥150 events) and simulate (a) a price-only entry at the first-bar trigger and (b) the same entry that also needs 15-minute RVOL ≥3. Compare expectancy per opportunity, not per trade, so missed trades count as zero. Adopt (b) only if it beats (a) after costs and holds in a hold-out season.

**Q283. Can high volume reflect distribution, churn, passive flows, or a block deal instead of directional accumulation?**
*Taught + India fact.* Yes. Chirag: volume while price fails to rise is "a far more dangerous thing" (DD P3-R13). A participant warns that stocks already bought up by insiders gap and then sell off, with only retail buying left (MC P6-R55). India fact: block deals trade in separate windows and bulk deals are disclosed after the close, and index rebalances and F&O expiry create passive volume. Check the bulk and block reports before calling a high-volume day accumulation.

**Q284. Is a rising price with high turnover followed by sustained demand, or by repeated rejection at the same level?**
*Taught + Default (test).* Read the price, not the bar's volume. Sustained demand shows as a pullback that is reclaimed, "the strongest sign that demand is sustaining" (MC P7-R21), and as later breakout bars stronger than the trigger bar (DD P5-R14). Rejection shows as a failed pullback (DD P5-R11) or a loss of the trail level after the move (DD P5-R15). Default: three rejections at the same level within 15 minutes, with turnover still high, mean supply; tighten the stop or exit.

**Q285. Does delivery data add useful end-of-day context, and how is it prevented from leaking into morning decisions?**
*Taught + India fact + Default (test).* Chirag never uses delivery %, "whether at the end of the day or during the day", and it can't be used "at 9:20" (DD P3-R18 ~1:07:45). India fact: NSE publishes deliverable quantity only after the close. Default: if you keep it for research, stamp it as available from the next session and allow it only in Day-1-onward decisions. Add it only if it measurably cuts failed EPs (DD P3-R19).

**Q286. When two EP candidates have different RVOL values, does that comparison improve ranking after liquidity is controlled?**
*Taught + Default (test).* Both speakers say no. Anurag compared RVOL across Ashapura, BDL and GIC and said it has "never helped me" (MC P7-R27 ~3:23:57). Chirag: picking a 4× name over a 2× name "won't work" (DD P3-R11). Default test: within the same turnover band, rank by 15-minute RVOL and check whether the top half beats the bottom half over ≥100 EPs.

**Q287. Can a valid entry be taken using price alone while volume is used only for eligibility and capacity?**
*Taught.* Yes; that is the sources' method. Entries and trails are decided on pure price, with no volume or RVOL (DD P5-R16, P5-R25), and volume counts only if it "shows up in price" (DD P3-R5). Volume's remaining jobs are the turnover floor for eligibility (DD P2-R37) and capacity sizing (topic 16).

**Q288. Which conclusions about institutional buying, delivery accumulation, or beneficial ownership cannot be established from volume alone?**
*Inferred + Taught + India fact.* From volume alone you can't tell who bought, whether they were institutions, whether shares went to delivery, or who owns them now. Even the speakers disagree on timing: Chirag says buy with institutions in the first minute (DD P3-R12), while Anurag says institutions take time to decide (DD P1-R13; DD inconsistencies #7). India fact: ownership changes show only in bulk and block deal reports, quarterly shareholding patterns and SAST disclosures, all after the fact.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** auction shares, continuous shares, traded rupees, session phase, and historical cumulative participation curves.
- **Decision:** Compute full-day-volume ratio, same-time RVOL, and turnover as distinct features. Keep a price-only entry variant separate from a volume-confirmed one.
- **Acceptance check:** Use identical auction inclusion and session clocks in numerator and denominator. Avoid deleting baseline days because of information not available when that baseline was constructed.
