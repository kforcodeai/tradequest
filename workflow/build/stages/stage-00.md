## S0. Build and refresh the EP study database

**When:** After each results season ends, as the quarterly deep dive, and before the next season. The Oct–Nov 2025 season used results dates from 1 Oct to ~15 Nov; the masterclass that demonstrates it was uploaded on 28 Nov 2025. Not used on a live morning.
**Taught by:** Chirag (MC Part 1 [~0:03:17](https://www.youtube.com/watch?v=okLjHxgiDqE&t=197s)–0:21:00); Anurag replays the resulting day-wise list (MC Part 4 [~1:32:17](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5537s)–1:35:22). DD adds Chirag's live universe sort (DD Part 2 [~0:52:15](https://www.youtube.com/watch?v=_ru5Z-DJkCA&t=3135s)–0:56:23).
**Inputs:** Daily prices and adjustment history, event-calendar discovery rows, actual filings/revisions with publication and receipt times, and a dated venue/security session calendar.
**Output:** A reproducible candidate/event study list with verified catalyst links or explicit unknowns, inclusion/skip reasons, and outcome labels released only when their horizon matures.
**Advance if / Reject if:** For the historical reconstruction, keep the ≥3% gap/date-match screen as described below. For event research, advance only after verifying the actual announcement and its availability time against the applicable session; preserve unmatched rows as unverified candidates, not confirmed results EPs. See operating guide §3.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

The database is a study tool, not a live tool. It captures the objective case: results declared after the close, followed by a ≥3% gap at the next open. That leaves out news-only EPs, delayed Day-1/Day-2 reactions and most during-market EPs. Build it after each season, replay it day by day, and include the failures. Live, you skip it and sort the whole universe by gap at 9:08.

**W0.1. Why build a database at all, and is it for study or for live trading?**
*Taught.* For study. Chirag decides the purpose first, then the process: database → context (selection) → action (MC P1-R1, P1-R2 ~0:03:17). His stated purposes are to learn the deep-dive process; to see how EP trading happens in the real market, step by step through the day; to review the quarter (which stocks were EPs, which ran, how they behaved after the gap, where extra entries and exits could have been taken); and to run a live simulation (~0:04:17–0:05:20). "This database will be mostly useful to you in situations like the simulation" (~0:19:26). The scope is stock selection and identification; trade management is deferred (MC P1-R3). It is the same process he used for his 2017–2022 EP research (~0:07:52). (see Q911)

**W0.2. Which EPs go into the database, and why only those?**
*Taught.* Post-market EPs: results declared after the close, gap next morning. Chirag splits EPs by context into post-market and during-market (MC P1-R5 ~0:06:50). Post-market EPs are "the easiest" and "very objective". During-market EPs are "a bit challenging": you usually can't trade them in market hours that day, so you trade them later as an EP follow-through or EP failure reset (MC P1-R6). Post-market EPs alone are enough: they give a large enough sample, and the learning carries over to follow-through and failure-reset trades (MC P1-R8 ~0:07:52). A during-market list is an optional add-on (W0.9). (see Q912)

**W0.3. What does the gap scanner qualify, and on what software?**
*Taught.* It is an AmiBroker exploration (caption "ME Broker"). It has many columns, such as liquidity filters, a gap-up filter and other data he uses later, but "my main filter here, the one that works as the qualifier, is 3%" (MC P1-R7, P1-R9 ~0:08:53). Anurag measures the gap from the previous close (MC P4-R27 ~1:36:28). Copy the exploration output into a "Data Sheet" in Excel and add an SRN column (1, 2, 3 …) so rows can be matched by VLOOKUP (MC P1-R10 ~0:09:55). A second scanner shows today's high, today's low and the "undercut"; he says it should have been merged into the first and is "not that important" (~0:09:55). The columns and liquidity values appear only on screen, and the data feed is never named. (see Q913)

**W0.4. Why 3%, and is it a hard line?**
*Taught + Default (test).* Post-market EPs come in many situations, so "we need an objective cut-off mark… Without it we won't consider it an EP" (MC P1-R7 ~0:07:52). For the database, 3% is the qualifier. Live, it bends: "usually we look at 3%-plus; we can look at smaller too" (MC P1-R35), 2.5% "in some cases" (MC P3-R48). DD adds Chirag's ~2% on a negative open: "2% is equivalent to 3% on a good day" (DD P2-R36). Default (test): scan the database at ≥2% and tag each row 2–3%, 3–10% or >10%, so you can test whether the 2–3% band behaves like 3–10% before trading it (see Q924).

**W0.5. Where do the results dates come from, and what date window is pulled?**
*Taught + India fact.* From the exchange site (likely NSE; shown only on screen): Announcements → Event Calendar, custom range **1 October to roughly 15 November**, "most of your EPs come in by then"; click Go and download (MC P1-R11 ~0:09:55). You can go back as far as you like, provided you have the 3% gap data; Chirag offered to provide it (~0:10:56). India fact: NSE's Event Calendar has Equity and SME tabs, a Purpose filter, presets up to "Last 24 Months", a Custom range and a CSV download (Q954). The September-quarter deadline is 14 November (45 days), which is why the window ends near the 15th (Q943; the link is inferred).

**W0.6. Which board-meeting purposes are deleted, and how is the event list cleaned?**
*Taught + Inferred.* Press Ctrl+T to make a table, filter Purpose, keep only **Financial Results**, and delete the rest. He selected "these five" non-earnings purposes; only meeting rescheduled, [fund] raising and stock split are named (MC P1-R12 ~0:10:56–0:13:17; the captions go silent during an Excel glitch, ~0:12:47–0:13:17). Then delete Company name, Purpose and Other Details, keep **Symbol and Date**, and sort Symbol A→Z, then Date oldest→newest (MC P1-R13). The reason: only an earnings date can explain a results gap. Inferred caution: a "meeting rescheduled" row may carry the real new date, so deleting it can leave a stale date and tag a genuine gap "No" (see Q948).

**W0.7. How is a gap matched to its result (the EP Qualifier sheet)?**
*Taught + Inferred.* Copy the Data Sheet columns from SRN up to the Date/Time column into the EP Qualifier sheet, then VLOOKUP the board-meeting date in (~0:14:20). A formula returns the weekday number and adds the days to the next trading day: a **Friday (5) adds 3** (Saturday, Sunday, Monday). Example: Friday 10 Oct 2025 gives an expected gap date of 13-10-2025 (MC P1-R14 ~0:15:21). Add the holiday number (W0.8). If the expected date equals the scanner's gap date, the sheet shows "Yes": the gap is results-driven (MC P1-R16 ~0:16:22). Inferred: Friday = 5 implies Monday = 1 numbering, as in Excel's WEEKDAY(date, 2), so Monday–Thursday and Sunday add 1 and Saturday adds 2. The formula ("1257" in the captions) isn't read out, and the lookup key isn't shown. (see Q916)

*Inferred — operational correction:* this sheet matches dates, not information availability or causation. Preserve the teaching for reconstruction; production research needs the actual filing, revision, publication/receipt times, stable issuer identity and a session calendar. A result dated Friday but released after Monday's open cannot explain Monday's auction. Special sessions and several filings per issuer require explicit handling (agent contract §3).

**W0.8. How are exchange holidays handled, and what did the 2025 season need?**
*Taught + Inferred.* Search the NSE holiday list and put a holiday number in a column: **0** for most rows, **1** for a one-day holiday, **2** for a two-day festival; "generally only one will be added" (MC P1-R15 ~0:15:21–0:16:22). He names "holidays in October" and Guru Nanak Jayanti "on the 5th" (November). His example: if the expected gap date is the 21st and the market is shut, put 2; a date on the 24th needs nothing. Q917 checks this against NSE's 2025 holiday circular: 2 Oct, 21–22 Oct and 5 Nov were holidays, with a Muhurat session on 21 Oct. So a Monday 20 Oct result maps to 23 Oct with a "2", which skips the Muhurat session as a first response (see Q917, Q918).

**W0.9. How are during-market EPs caught, and what does that filter miss?**
*Taught.* In the same scanner, remove the gap-up filter and add a net-change filter, e.g. the stock is up **4% or 6% on the board-meeting date**. No date matching is needed (MC P1-R18 ~0:17:23–0:18:24). A 4%-on-the-result-date list can come from Chartink [?], which is fine "if you take the recent quarter" (MC P1-R21 ~0:20:28). The miss: the 4% must happen the same day, so Day-1 and Day-2 reactions are not captured (Chirag says "second-day or third-day move"). Catching them means going through the earnings list stock by stock. With about 2,300 stocks he needed about three sheets; a market-cap filter shortens it, but it stays "hectic" (MC P1-R19, P1-R20). Liquidity or market-cap filters need separate work. (see Q921)

**W0.10. What happens to the qualified list, and what do you study in it?**
*Taught.* Import the "Yes" list into TradingView date-wise (MC P1-R17 ~0:17:23). He shared it as the "EP deep-dive watchlist" to copy (~0:04:17). In his original research he also typed in result details and ORB entries; that's no longer needed because the results sheet updates automatically (~0:17:23). Anurag replays the list "day by day", reading the gap's context and the results each day. He skipped 6–7 Oct ("hardly about two to five results") and started on 13 Oct (MC P4 ~1:32:17). Study the failures too. DD: validate any factor on all failed EPs, not cherry-picked winners (DD P3-R17). MC: count where the setup failed (MC P6-R41). (see Q594)

**W0.11. How does live trading differ from the database?**
*Taught.* "You don't have to do anything." Open the stock screener (likely TradingView's), sort by gap-up, select every gap above 3%, add them to a watchlist, then sort them by context (MC P1-R22 ~0:19:26). The gap data settles at 9:08, which leaves 7 minutes (MC P1-R24) → see S4. DD adds Chirag's version. He sorts a "Total Universe" list at 9:08 that is already filtered: market cap ₹1,000 cr–₹2 lakh cr, no 5%-band stocks [?], turnover ≥₹5 cr (he is considering ₹10 cr). He sorts that list rather than an existing portfolio, because names already added there aren't re-added and gappers get missed (DD P2-R35, DD P2-R37, DD P2-R42). (see Q920, Q881)

**W0.12. How often is the deep dive repeated, and how long does it take?**
*Taught + Default (test).* Every results quarter. The next one comes "after January–February, when this whole EP [season] is done", and he planned a monthly version for momentum-burst trades (MC P1-R4 ~0:06:21). The time it takes is not taught. The on-screen database demonstration ran from ~0:06:48 to 0:21:00, including an Excel glitch. The whole deep dive with replays filled the 3:31:07 session, uploaded about two weeks after the 14 Nov deadline. Default (test): build the database within a week of the deadline, budget one working day to build it and one 3–4 hour session to replay it, then log the actual time and adjust.

**W0.13. What does the database structurally miss?**
*Taught + Inferred.*
- **News-only EPs.** Cochin Shipyard "won't qualify in your gap-up [list], because it's news-based" (MC P3-R19 ~1:01:37).
- **During-market EPs**, unless you add the net-change list (MC P1-R6, P1-R18).
- **Delayed Day-1/Day-2 reactions**, the speaker's "second-day or third-day move" (MC P1-R19). DD explains them: informed buyers wait for day-one emotion to fade, and committees take time (DD P1-R10, DD P1-R13).
- **Non-gappers that hit the upper circuit** by the close, from Aishwarya's last-quarter study (DD P2-R34).
- **Gaps under 3%**, which are sometimes traded live (W0.4).
- Inferred: pre-open releases, reschedules and special sessions break the date match (see Q919).

Record these as a known sample bias.

**W0.14. What does DD say about Chirag's scan and database, and does it match?**
*Taught.* DD never rebuilds the database. It matches on the 3% qualifier, the sort by gap and the watchlist (DD P2-R35). It adds the live universe filters (W0.11), notes that the delayed-EP idea "came up when we did research on EP in 2022" (DD ~0:21:46), and says to add a factor only if data on failed EPs shows it cuts failures (DD P3-R17, DD P3-R19). It differs on scope. The MC database keeps only results-matched gaps (MC P1-R16). In DD, Chirag "I don't even look at the earnings now". After 2–3 quarters he trades plain gap days all year, earnings or news (DD P2-R46, DD P2-R47, DD P2-R49). His current practice implies a wider study set: every gap day.

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Choose the discovery population and thresholds before inspecting outcomes; retain all qualifying events, failures and untradeable names (W0.4, W0.13).
- Export meeting dates for discovery, then verify each actual filing and its publication/receipt time. A meeting-date match alone is not a confirmed earnings catalyst.
- Map receipt time to the applicable exchange/security session calendar, including special sessions; keep during-session and delayed responses separate.
- Store official open, comparable previous close and adjustment basis. Preserve indicative gaps separately; exclude mechanical corporate-action gaps from earnings labels.
- Build a study list with stable issuer/event IDs, revisions and provenance; log missing data and sample exclusions.
- Compute outcome labels only after their observation horizon completes; feed matured outcomes to S1.
- Replay the full candidate population and portfolio constraints, then compare source variants separately (operating guide §§1, 7).

### Conflicts at this stage
- **Gap cut-off.** The database uses a fixed 3% (MC P1-R7); live it drops to 2.5% "in some cases" (MC P3-R48) or ~2% on a negative open (DD P2-R36). No KB convention; tag bands in the database (W0.4).
- **Results-only vs any gap.** The MC database tags only results-matched gaps (MC P1-R16). In DD, Chirag trades gap days without looking at earnings (DD P2-R47, DD P2-R49). This is a cross-video update, not listed in either inconsistencies file.
- **Universe filters.** The MC database applies no market-cap or turnover filter in the qualifier (MC P1-R9, P1-R21). DD's live Total Universe applies ₹1,000 cr–₹2 lakh cr and ≥₹5 cr turnover (DD P2-R37). Keep the study set wide and tag these fields, so the live filter can be tested on it.

### Not answered by the sources
- **The data source and the scanner's columns** (liquidity values, the "undercut" definition) are only on screen. *Default (test):* store gap %, previous close, open, high, low, close, traded value, market cap and band on every row (Q913).
- **The weekday formula and the lookup key** aren't read out, and neither is a rule for a symbol with two results meetings in the window. *Default (test):* key by issuer/ISIN plus event/revision ID, preserve publication and receipt times, and resolve the applicable session with an exchange calendar; deduplicate exchange copies without losing dissemination times (Q915).
- **The windows for other quarters** aren't given. *Default (test):* from the quarter's first day to its deadline plus one day: ~1 Jan–15 Feb, ~1 Apr–31 May, ~1 Jul–15 Aug (deadlines per Q943).
- **What "worked" means** in the study (follow-through definition, horizon) isn't defined. *Default (test):* use the separately proposed W1.5 Day-5 definition, count every qualifying row, and release its label only after that observation horizon completes; Q187 uses a twenty-event sample with different proposed bands.
- **How long the build takes** isn't stated (W0.12).
