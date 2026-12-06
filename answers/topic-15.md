## 15. Scanner design, data integrity, and alert logic

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Run separate scans for the evening results calendar, the 9:07–9:08 gap sort, intraday net-change reactions and the post-EP watchlist; compute the gap from the adjusted previous close, and never let end-of-day fields leak into a morning decision.

**Q241. Which separate scans identify pre-event candidates, opening gaps, intraday reactions, follow-through, and failure resets?**
*Taught + Default (test).* Five lists, as the sources use them:

- Pre-event: the exchange Event Calendar filtered to Financial Results (MC P1-R11, P1-R12), plus the evening fundamental priority list (MC P1-R34, P1-R36).
- Opening gaps: the 9:07–9:08 sort of the whole universe, keeping gaps ≥3% (MC P1-R22, DD P2-R35, P2-R42).
- Intraday reactions: a net-change filter of +4% or +6% on the result day (MC P1-R18), plus all-day tracking, because some non-gappers hit the upper circuit (DD P2-R34).
- Follow-through: recent EPs checked each morning for pullbacks (MC P4-R24, P5-R36).
- Failure resets: failed EPs watched for an undercut-and-break or a late surge (MC P3-R45–R47).

**Q242. What exact formula defines gap percentage, and which previous closing or reference price is used?**
*Taught + India fact.* Gap % = (opening price ÷ previous close − 1) × 100, measured from the previous close (MC P4-R27). India fact: the opening price is the pre-open equilibrium price discovered at 9:08; if none forms, it is the first trade from 9:15. Use the exchange's base price for the previous close, which is already adjusted for splits and bonuses on the ex-date. Before 9:08 the figure uses the indicative price, so label it "indicative gap".

**Q243. Are opening-gap percentage, open-to-current return, and previous-close-to-current return stored as distinct fields?**
*Taught + Default (test).* Store them separately. Chirag's live list is a gap sort (MC P1-R22), while his during-market database uses net change on the result day, +4% or +6%, which is previous-close-to-current (MC P1-R18). Default fields, each with a timestamp: gap % = open ÷ previous close − 1; open-to-current = last ÷ open − 1; previous-close-to-current = last ÷ previous close − 1. A 6% gap now at +2% (open-to-current −3.8%) is a different event from a flat open now at +6%.

**Q244. How are ex-date adjustments prevented from creating false gaps and false volume comparisons?**
*India fact + Default (test).* On a split or bonus ex-date the exchange adjusts the base price, so its % change is clean. The risk is a vendor that compares the open with an unadjusted close, or volume history that isn't rescaled. Default: join the scan to the corporate-actions file. On any ex-date, recompute the gap from the adjusted close, multiply pre-ex volumes by the split or bonus ratio, and flag the row for manual review. Flag any special dividend above 2% of price as well.

**Q245. What thresholds define the broad discovery scan, and which belong only in the later execution filter?**
*Taught + Default (test).* Discovery (broad, mechanical): gap ≥3%, or down to ~2–2.5% on a weak open or a thin list (DD P2-R36, MC P3-R48); market cap ₹1,000 cr–₹2 lakh cr; no 5% band; turnover ≥₹5 cr (DD P2-R37). Chirag treats the 3% gap as the only qualifier and other columns as supporting data (MC P1-R9). Execution (later, mostly judgement): gap 3–10% with 20%-circuit opens excluded (MC P6-R45); catalyst plus neglect (DD P2-R39); no steep 4–7-day run-up (MC P3-R32); liquidity for your size; room to the band; first-bar geometry. Qullamaggie's US floor of ≥10% (Q-SETUPS2021-R6) would exclude most of the Indian working band.

**Q246. Could a strict discovery filter exclude a valid delayed or non-gap EP before context is reviewed?**
*Taught.* Yes. A gap list misses news-driven breakouts that don't gap, such as Cochin Shipyard's revival on sector news (MC P3-R19, P4 ~1:17:55); results declared during market hours (MC P1-R6); and Day-2 or Day-3 reactions, which even the net-change filter misses (MC P1-R19). Delays are normal: informed buyers wait for day-one emotion to fade (DD P1-R10), and institutions take time to decide (DD P1-R13). Keep a separate result-day list and review it at the close instead of tightening the discovery filter.

**Q247. Which liquidity fields can the scanner measure directly, and which require a separate depth or broker check?**
*India fact + Default (test).* Directly measurable from exchange or vendor data: price, market cap, daily traded value and volume, number of trades, average trade size, band, and delivery quantity (after the close only). Needing a live quote or broker check: bid-ask spread, the five best bids and offers in the standard feed, how fast depth refills, and whether your broker accepts the order size and type. The sources use only turnover (DD P3-R10, P3-R15); spread and depth are never discussed.

**Q248. Can the scan combine pre-event median turnover, current turnover, spread, and a position-capacity estimate?**
*Default (test).* Yes, as a capacity line on each card. At 9:08: pre-event 20-day median turnover from the bhavcopy, and capacity = 5% of that median. From 9:16: add current cumulative traded value, the latest spread %, and a second cap of 10% of the value traded in the trigger minute; capacity is the smaller of the two. Show capacity in ₹ next to the planned position value and flag it red when the plan exceeds capacity. Spread needs a quote snapshot, not a scan.

**Q249. Are data fields live, delayed, revised, estimated, or available only after the close?**
*India fact + Default (test).* Live: pre-open indicative price and quantity (9:00–9:08), last price, cumulative volume and traded value, and depth. Revised or end-of-day only: the official close, delivery quantity and %, bhavcopy turnover, and bulk and block deal reports. Quarterly: shareholding and pledges. Estimated: vendor market cap (last price × shares on file) and any "projected volume". Check whether your vendor's feed is real-time or delayed, and tag every field with its source and timestamp.

**Q250. Does the historical scan accidentally use the final daily high, close, delivery percentage, or full-day volume for a morning decision?**
*Taught + Default (test).* It will unless you guard against it. Common leaks: qualifying a 9:15 entry with the day's high, close or full-day volume; using delivery %, which is published after the close (Chirag: not usable "at 9:20", DD P3-R18 ~1:07:45); and a gap computed from a later revised open. Guard: build each historical decision row only from data stamped before the decision time (9:08 for the gap, 9:16 for the first bar). Then run a canary test: scramble every post-decision field and confirm no decision changes.

**Q251. How frequently does the scan refresh, and what delays occur between the exchange, vendor, alert, and trader?**
*Taught + Default (test).* The sources sort once, when the gap list settles at 9:07–9:08 (MC P1-R24, P6-R44); some portals show it at 9:00–9:01 (MC P4 ~1:34:20; MC inconsistencies #2). After 9:15 they watch 6–8 tiled 1-minute charts, not scans (MC P7-R31). Manual order entry takes 15–30 seconds (DD P4-R41). Default: refresh the gap scan at 9:05, 9:08 and 9:15:30, and the intraday net-change scan every 5 minutes. For one month, log exchange time, alert time and your click time, and keep the total delay under 10 seconds.

**Q252. What happens when a stock has no pre-open match or opens after the rest of the market?**
*India fact + Taught + Default (test).* If no equilibrium price forms in pre-open, the stock has no 9:08 open; its first trade from 9:15 becomes the open, so it is missing from the 9:08 gap list. Default: rescan at 9:15:30. Taught fallback: keep tracking result-day stocks all day, because some open below the previous close and then run, and some non-gappers hit the upper circuit (DD P2-R34); look again from 9:30 (DD P2-R33). A stock that opens late after a halt is not a Day-0 opening trade (Q237).

**Q253. How are symbols, ISIN changes, duplicate listings, and renamed companies matched across data sources?**
*India fact + Taught + Default (test).* Key on ISIN, not symbol. NSE changes symbols after name changes and publishes symbol-change files, and a face-value split brings a new ISIN. Default: keep one mapping table (ISIN history, NSE symbol, BSE code, company name, listing dates) and join every source through it. Merge BSE-only history from before an NSE listing, as Chirag did for Waaree RTL (MC P4-R26). Reconcile monthly: any overnight move larger than the stock's band, with no corporate action, is a mapping error until checked.

**Q254. What tests confirm that logical AND/OR conditions, units, and lookbacks match the intended scan?**
*Default (test).* Build fixtures from known days and assert the output. 13 Oct 2025 should give two gap-ups, with Affordable dropped as illiquid and Waaree RTL kept at ~4–5% (MC P4 ~1:34:20, ~1:36:28). A Friday 10 Oct board meeting should map to a 13 Oct gap (MC P1-R14). Also test units (₹ crore vs ₹ lakh), percentages vs fractions, and lookbacks that exclude today (SB-FLOW2014-R6). Give each AND/OR branch one row that passes only through that branch.

**Q255. How are candidate counts, missed qualified events, false positives, and alert delivery failures audited?**
*Taught + Default (test).* Weekly audit:

- Candidate counts per day against the number of results declared.
- Missed events: compare the scan with a hand list of result-day stocks up ≥4% at the close (MC P1-R18); target under 5% missed.
- False positives: the share of hits removed at review, with reason codes.
- Alert failures: alerts not delivered within 10 seconds.

Chirag's "Yes" tag already reconciles gaps with result dates (MC P1-R16). Audit failed EPs too, not only winners (DD P3-R17).

**Q256. What fallback process identifies opportunities when the scanner or its data feed fails?**
*Taught + India fact + Default (test).* Any screener sorted by gap will do; "live, no database is needed" (MC P1-R22), and Screener.in covers the results check (MC P1-R25). India fact: NSE's website has a pre-open market page with indicative prices and % change for all stocks, and the NSE/BSE corporate-announcement feeds list overnight results. Default: keep a second device with the broker's top-gainers list and the NSE pre-open page open. If both fail, trade only names already on your evening priority list.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** raw discovery snapshot, expression version, data timestamps, adjustment basis, and candidate deduplication key.
- **Decision:** Separate opening gap from close-to-current return and discovery from execution filters. Retain rejected candidates and missing-data reasons.
- **Acceptance check:** Validate AND/OR precedence, rupee/crore conversion, prior-day offsets, and feature availability. A later revised historical scanner output must not replace the originally observed list.
