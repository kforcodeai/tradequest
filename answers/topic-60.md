## 60. Building an Indian EP database: Excel, the Event Calendar, scanners

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Chirag's study database joins a ≥3% gap scan to the exchange's Financial Results dates through a next-session date formula with manual holiday numbers; it captures only post-market EPs, its date offsets are historical shortcuts. Agent research must join actual filing receipts to the correct session, including special sessions; the live auction sort follows the current session state.

**Q911. In what order does Chirag build his quarterly EP deep dive, what does he settle first, and what is deliberately left out?**
*Taught.* He writes down the purpose first, then the process (MC P1-R1). The process runs database → context (selection) → action, ending in a live simulation (MC P1-R2). The scope is stock selection and identification; trade management and exits are deferred (MC P1-R3). It is the same process he used for his 2017–2022 EP research (MC P1 ~0:07:52). He repeats it every results quarter, next after the January–February season, and planned a monthly version for momentum-burst trades (MC P1-R4, P1 ~0:06:21).

**Q912. Why does the database hold only post-market EPs, and what does that choice leave out?**
*Taught + Inferred.* Post-market results (declared after the close, gap next morning) are "the easiest" and "very objective" to identify. They alone give enough sample, and the lessons carry over to follow-through and failure-reset setups (MC P1-R5, P1-R8). Left out: results declared during market hours, which you usually can't trade that day and trade later as a follow-through or failure reset (MC P1-R6), and every Day-2 or Day-3 reaction. A study built this way says nothing about intraday-results EPs; record that as a known sample bias.

**Q913. In Chirag's AmiBroker exploration, which column qualifies a row, what are the other columns for, and what does the second scanner add?**
*Taught + Default (test).* The only qualifier is a gap-up of at least 3%; liquidity filters and the other columns are supporting data for later use (MC P1-R7, P1-R9). He runs the exploration, pastes the output into a "Data Sheet" in Excel and adds an SRN (1, 2, 3 …) so rows can be matched by VLOOKUP (MC P1-R10). A second scanner shows the day's high, the day's low and an "undercut" column. He says it should have been merged into the first and is "not that important" (MC P1 ~0:09:55). The column definitions appear only on screen. Default (test): store gap %, previous close, open, high, low, close, traded value and market cap on every row.

**Q914. What are the exact steps for pulling results dates from the Event Calendar into Excel?**
*Taught + India fact.*
1. On the exchange site (likely NSE), go to Announcements → Event Calendar. Set a custom range from 1 Oct to ~15 Nov, because most of the quarter's EPs fall there; click Go and download (MC P1-R11).
2. Press Ctrl+T to make a table. Filter Purpose, keep only Financial Results, and delete the rest, such as meeting rescheduled, fund raising and stock split (MC P1-R12).
3. Delete every column except Symbol and Date. Sort Symbol A→Z, then Date oldest→newest, and paste beside the gap list (MC P1-R13).

India fact: [NSE's Event Calendar](https://www.nseindia.com/companies-listing/corporate-filings-event-calendar) has Equity and SME tabs, Company and Purpose filters, preset periods ("Next 1 Week", "Last 3 Months" and others), a Custom range and a "Download (.csv)" button. Use the Equity tab.

**Q915. How does the EP Qualifier sheet join the two lists, and what key should the lookup use?**
*Taught + Default (test).* The demonstration copies scanner rows into an EP Qualifier sheet and looks up a meeting date (MC P1 ~0:14:20). That is a research shortcut. For an agent, join by issuer/ISIN, fiscal period, event identity and revision; retain symbol history. A meeting is a scheduled event, not proof that results were published. Match gaps to actual filing publication/receipt and the next applicable response session. Multiple meetings, reschedules and duplicate exchange copies need explicit resolution, not first-match VLOOKUP.

**Q916. What formula turns a board-meeting date into an expected gap date, and what does it add for each weekday?**
*Taught + Inferred + Default (test).* The taught shortcut adds weekday and holiday offsets; Friday adds three (MC P1-R14). `WORKDAY` improves ordinary weekday handling but still excludes weekend trading and cannot represent shortened/special sessions by itself. For the agent, find the first eligible session after the actual filing receipt on a venue/security calendar. Keep both first-response session and next regular session. A meeting-date formula is useful for candidate preparation, not a reliable event timestamp or causal join.

**Q917. Which NSE holidays fell inside the 2025 window, and what holiday number does each need?**
*India fact + Taught.* The [2025 NSE calendar](https://nsearchives.nseindia.com/content/circulars/CMTR65587.pdf) lists 2 October, 21–22 October and 5 November as holidays in this window, but explicitly provides a Muhurat session on 21 October. The source's manual offsets describe a regular-session study (MC P1-R15). Thus 1 October after-close → 3 October and 4 November after-close → 6 November are ordinary-calendar examples; 20 October → 23 October skips a real response opportunity on the 21st. Label that exclusion rather than calling the 23rd the first trading response.

**Q918. In the current 2026 season, where does Chirag's 0/1/2 holiday rule break?**
*India fact + Default (test).* A Thursday 1 October 2026 after-close release next has a regular session on Monday 5 October; the Friday holiday plus weekend breaks a simple 0/1/2 add-on. More importantly, the [2026 calendar](https://nsearchives.nseindia.com/content/circulars/CMTR71775.pdf) includes Sunday 8 November Muhurat trading. Its [specific circular](https://nsearchives.nseindia.com/content/circulars/CMTR76941.pdf) sets continuous opening at 14:20. Friday/Saturday releases can first react there. `WORKDAY` alone still misses it. Store the special-session response and Monday's incremental gap separately; do not collapse both into one overnight return.

**Q919. When does the "Yes" match fail for a gap that really was results-driven?**
*Inferred + Default (test).* A date match misses same-day/pre-open releases, reschedules, multi-day meetings, special sessions, and delayed responses (MC P1-R5, P1-R16, P1-R19). Audit both matched and unmatched rows against exchange filings. Checking only ≥3% gappers cannot measure recall for all earnings EP variants. Report false matches, missed events, ambiguous causality, timing errors and coverage with explicit denominators. A proposed mismatch target such as 5% is not evidence of adequate data quality; error severity and decision impact matter.

**Q920. What happens to the matched list, and what replaces the database in the live market?**
*Taught.* The "Yes" list is imported into TradingView date-wise as the study set (MC P1-R17). In his original research he also typed in result details and ORB entries; that's no longer needed because an auto-updated results sheet exists (MC P1 ~0:17:23). Live, there is no database: sort the screener by gap, add every gap above 3% to a watchlist, then judge context (MC P1-R22). In the deep dive he sorts the "Total Universe" at 9:08 rather than a portfolio list, because stocks already in a portfolio aren't re-added and gappers get missed (DD P2-R42).

**Q921. How does Chirag capture during-market results EPs, and would his method catch this case: a Tuesday 13:30 result, the stock closes +2.8%, then rises 7% on Wednesday?**
*Taught + Inferred.* Replace the gap filter with a net-change filter, e.g. up 4% or 6% on the board-meeting date; no date matching is needed (MC P1-R18). A Chartink list of "4% on the result date" is fine for the recent quarter (MC P1-R21). It catches only same-day moves, so this case is missed: +2.8% fails the filter, and Wednesday's 7% is a Day-2 reaction (MC P1-R19). Catching it takes a stock-by-stock pass over the earnings list: about 2,300 stocks, which needed ~3 sheets. A market-cap filter shortens the pass, but it stays "hectic" (MC P1-R19, P1-R20).

**Q922. What columns does the shared results sheet carry, which one is filled by hand, and why does that one matter?**
*Taught + Inferred.* Anurag posted the sheet in the chat; each day's results are dumped into it (MC P1 ~0:28:07). Columns: Symbol, Result Date, Market Cap, Circuit Filter (price band), Current Market Price, a post-market vs pre/during-market flag, and Sales, with EPS above and Operating Profit Margin below. Most of it is now automated; the timing flag is still filled in manually. That flag decides whether a row is a Day-0 gap candidate or a later follow-through (MC P1-R5, P1-R6), so a wrong entry puts a stock on the wrong morning. Anurag's replay highlighted Friday post-market and Saturday results for Monday (MC P4-R20).

**Q923. How did Chirag cut the results sheet down to a tradable list, and what did his ₹263 cr, ₹400 cr, "RV" and Ather calls show?**
*Taught.* Filter or sort the sheet by market cap, circuit filter and CMP (MC P1-R41). His calls: a ₹263 cr stock is not traded; ₹400 cr is "quite small"; small names like "RV" [?] are out; majors like Ather [?] can be traded. Then apply a ₹1,000 cr filter, which he expects to drop the 5%-circuit names (MC P1-R42). If your own list causes problems, copy the filtered list from the sheet: it stays "small and concentrated", so you don't look at 2,300 stocks (MC P1-R43). The ₹400 cr stock carried a 20% circuit, so bands must be read, not inferred from market cap (Q232).

**Q924. Should the study database use the same 3% cut-off as the live sort, and how should it store the bands the sources argue about?**
*Taught + Default (test).* The database qualifier is an objective 3% (MC P1-R7). Live, the cut-off flexes: down to 2.5% "in some cases" (MC P3-R48), down to ~2% on a negative open, since "2% is equivalent to 3% on a good day" (DD P2-R36), and above 10% is less preferred, with 20%-circuit opens not taken (MC P3-R50, P6-R45). Default (test): scan the database at ≥2% and tag each row 2–3%, 3–10%, >10% or circuit open, plus the NIFTY's open that day. Then test whether the 2–3% band on weak opens behaves like the 3–10% band before trading it.

**Q925. A ₹1,450 cr stock in the 20% band, with ₹3.2 cr median daily turnover, gaps 6% after a Friday-evening result. Does it make the Monday list?**
*Taught.* It depends whose filter. The masterclass ₹1,000 cr filter passes it, and so does the band (MC P1-R42). Chirag's deep-dive universe rejects it: turnover is below ₹5 cr (DD P2-R37). Anurag drops gappers that are "not very liquid" even when everything else qualifies, as he dropped Affordable on 13 Oct (MC P4-R23), and Part 6 called a ₹1,600 cr stock "very small" (MC inconsistencies #16). Net: keep it as a study-database row, but not as a Monday trade.

**Q926. What can't be reproduced from the masterclass alone, and how do you close those gaps?**
*Taught (known gap) + Default (test).* Missing, or shown only on screen:
- the AmiBroker columns and liquidity values (MC P1 ~0:08:53);
- the weekday formula, read only as "1257" (MC P1 ~0:14:20);
- which exchange site was used (likely NSE), and all five deleted purposes;
- the results-sheet layout.

Chirag offered to provide historical 3% gap data (MC P1 ~0:10:56). Default (test): write your own spec (Q913, Q916), rebuild the Oct–Nov 2025 season, and check it against the replay. The 13 Oct 2025 list should show two gap-ups, Waaree RTL and Affordable (MC P4 ~1:32:17).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** issuer/event IDs, scheduled meeting revisions, actual filing receipt, scanner reference prices, and session calendar.
- **Decision:** Use scheduled results to prepare; use observed filings to label events. Keep special-session and next-regular-session responses separate and exclude later OHLC fields from earlier entry features.
- **Acceptance check:** Replay holiday weekends, two meetings for one issuer, midnight releases, Muhurat sessions and delayed reactions. A date-equality join cannot silently assign causal truth.
