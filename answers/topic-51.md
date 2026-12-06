## 51. Stockbee 2010: discovery versus selection and dated trade rules

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The 2010 article is a broad discovery scan followed by strict selection (Bonde buys under 1% of matches), and its stop and exit details live in dated replies whose mechanics the notes leave unspecified, so keep body and replies separate and don't fill the gaps by assumption.

**Q801. How are dollar-change and percentage-change scan branches tested separately instead of being conflated with opening gaps?**
*Taught + Default (test).* The 2010 scan has two branches (SB-EP2010-R2):
- **A:** a gain of ≥$5, price ≥$62.50, and volume above 10,000 and rising;
- **B:** a gain of ≥8%, price above $1, volume above 3,000 and ≥3× the 100-day average.

The notes describe both as day gains, not opening gaps, and flag the volume units as unverified. To test them, tag each event A only, B only, or both. Record the opening gap and the full-day change separately, and report results per branch. Branch A has no Indian equivalent: the README says not to infer rupee thresholds by converting dollar figures (blogs README).

**Q802. What explains the difference between a broad scan and the tiny subset actually traded?**
*Taught + Inferred.* In a February 2010 reply, Bonde says he buys under 1% of scan matches (SB-EP2010-R5). The scan only discovers; selection then applies three filters:
- novelty and durability of the catalyst (SB-EP2010-R1);
- ≥100% earnings growth for uncovered stocks (SB-EP2010-R3);
- a float preference: under 25m shares, ideally under 10m (SB-EP2010-R3).

The local funnel is similar: 100+ results → 8–10 candidates → 3–4 to focus on (MC P7-R23). Log every stage of the funnel so you can test which filter actually adds value.

**Q803. Which dated entry context supports a two-session pre-entry low rather than an event-day stop?**
*Taught + Inferred.* The two-day-low stop comes from September 2010 author replies. The same replies mention delayed scans and a 50% earnings surprise (SB-EP2010-R6). The event-day-low stop comes from a January 2017 reply on the 2014 process-flow post (SB-FLOW2014-R5). The notes don't record the entry context behind the 2010 reply, so its reason isn't established. Inferred: the mention of delayed scans suggests entries after the event day, where a two-session low is a natural anchor. Keep both versions dated. Neither is the local practice, which is a ≤1.5–2% stop and never the day's low (DD P5-R5, P5-R6).

**Q804. What precise tranche rules are missing from the historical four-part exit description?**
*Taught.* The notes say only "four exit portions targeting 20%+" and list the tranche mechanics as unspecified (SB-EP2010-R6). Missing are:
- the size of each portion;
- the trigger for each (price target, % gain, time, or a moving average);
- whether 20%+ applies to each tranche or overall;
- how the stop on the remainder is handled, and whether it moves after the first sale.

Don't fill these in by assumption. If you want partial exits, test candidate versions on Indian data as Default rules. Note that the local magnitude style takes no partials (MC P4-R54).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** dated source version, each scanner branch, separate selection stage, and entry/exit timing.
- **Decision:** A close-to-close dollar or percentage move is not an opening gap. Simulate discovery, discretionary selection, and execution independently.
- **Acceptance check:** The historical two-day-low and event-day-low stops belong to different dated descriptions. An incomplete four-tranche exit cannot be implemented by inventing tranche amounts or levels.
