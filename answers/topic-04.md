## 04. Catalyst authenticity, materiality, and timing

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Treat the exchange filing and its dissemination timestamp as the ground truth. The sources say little about authenticity (Chirag calls the catalyst the least important factor), so most rules here are India facts and tests.

**Q065. What is the original source of the catalyst, and can the actual exchange filing be retrieved?**
*India fact + Taught + Default (test).* The original source is the company's filing on the NSE and BSE corporate-announcement feeds; for results, that's the "Financial Results" filing with its PDF. Chirag reads a screener's Quarterly Results page and opens the results PDF only when something looks off (MC P1-R25, MC P1-R26). Default (test): if you can't retrieve the exchange filing before entry, mark the catalyst "unverified" and apply Q079.

**Q066. What are the announcement time, exchange publication time, data-provider time, and first observed price-response time?**
*India fact + Default (test).* Record four times:
1. **Announcement:** when the board meeting ended and the company announced the outcome.
2. **Exchange publication:** the dissemination time shown on each NSE/BSE announcement.
3. **Data provider:** when your screener or terminal first showed it.
4. **First price response:** for post-close news, usually the 9:00–9:08 pre-open; otherwise the first 1-minute bar after dissemination.

SEBI's LODR rules require results to be disclosed within 30 minutes of the board meeting ending (check the current circular). The MC study uses only the board-meeting date (MC P1-R14), which is coarser.

**Q067. Was the information public before the entry decision, or would using it introduce hindsight?**
*Default (test).* Use the exchange dissemination timestamp as the cutoff. Information counts as usable only if it was disseminated before your decision time, e.g. 9:08 for a Day-0 bid. Hindsight creeps in when a backtest uses the board-meeting date (MC P1-R14), screener data that was updated later, or a filing's date alone for a release at 14:30. Default (test): store the dissemination time to the minute, and exclude any trade where you can't show it came before the entry.

**Q068. Is a board-meeting date being mistaken for the actual results-release timestamp?**
*Inferred + India fact.* It's a real risk. The MC study takes board-meeting dates from the Event Calendar, assumes a post-market release, and matches each to the next gap day (MC P1-R11, MC P1-R14–R16). In practice, Indian boards release results during market hours, after the close or late at night, and meetings get postponed; the Calendar lists "meeting rescheduled" rows (MC P1-R12). A during-market release breaks the date match (MC P1-R18). Use the results filing's dissemination time, not the meeting date.

**Q069. How are postponements, amended filings, corrected results, and withdrawn announcements handled?**
*Default (test).*
- **Postponed meeting:** drop the candidate and re-add it on the new date. Don't treat a gap on the original date as earnings-driven.
- **Amended or corrected results:** judge on the version that was public at your entry. If a correction changes revenue, operating profit or EPS by more than ~10%, reassess any open position that session (Q080).
- **Withdrawn announcement:** exit at the next opportunity, regardless of the stop.

Log and tag each case in the event sample.

**Q070. What exactly is new relative to the company's previous disclosures?**
*Taught + Default (test).* Compare with last quarter's numbers and what management said then (DD P2-R1–R3, MC P5-R43). "New" can mean:
- breakthrough earnings in a dead stock (MC P2-R27);
- ATH EPS (MC P2-R29);
- a first profit (MC P2-R16);
- a legacy business entering a new area (MC P2-R36);
- clarity on a known doubt (MC P5-R47).

Default (test): before entry, write one line on what is new compared with the last filing. If you can't, the catalyst is weak.

**Q071. Is the catalyst financially material relative to existing revenue, profit, market value, or capacity?**
*Inferred + India fact + Default (test).* The sources give only fragments:
- order books are capped by production capacity (HAL; MC P5-R53);
- in a confusion → clarity setup, a smaller news "delta" is enough (MC P5-R48);
- a gap in a heavily tracked large cap signals more surprise than one in a small cap (MC P5-R44).

India fact: SEBI's LODR rules have a quantitative materiality test for disclosures; check the current circular. Default (test): count a catalyst as material if any of these holds: the order value is at least 10% of trailing-12-month revenue, the profit change is at least 10% of trailing PAT, or the implied value change is at least 5% of market cap.

**Q072. Is the announcement binding and actionable, or preliminary, conditional, or promotional?**
*Default (test) + India fact.*
- **Binding:** a signed contract, purchase order or letter of award with a value and a timeline; reported results.
- **Preliminary or conditional:** L1-bidder status, an MoU, "in talks", a board approval subject to shareholder or regulatory approval, or an enabling resolution for a fund raise.
- **Promotional:** press releases without numbers, or media interviews.

Default (test): only binding items qualify as Day-0 catalysts. Treat preliminary ones as speculative (Q055).

**Q073. What conditions must be satisfied before the expected financial benefit can occur?**
*Inferred + Default (test).* List them for each catalyst:
- production capacity and execution time (orders are capped by capacity; MC P5-R53);
- regulatory or shareholder approvals;
- financing;
- customer acceptance or project milestones;
- commodity prices or subsidies.

Default (test): if the benefit needs approvals or capacity that aren't yet in place, or lands more than 4 quarters out, treat it as a theme catalyst, which moves more slowly (DD P2-R13), not as an earnings EP.

**Q074. Does the catalyst affect the listed entity directly, a subsidiary, or another company with a similar name?**
*Taught + Default (test).* Check it. Chirag's screener search for "Anand Rathi" returns both Anand Rathi Share and Anand Rathi Wealth (MC ~0:22:03). Read the consolidated statement, which includes subsidiaries (MC P1-R27). Default (test): match the filing's symbol and ISIN to the gapping stock. For subsidiary news, the effect must be material to the listed parent (Q071). News about a similarly named group company is not a catalyst.

**Q075. If several announcements coincide, how is the likely driver distinguished without pretending certainty?**
*Default (test).* Record every announcement in the same window: results, dividend, bonus, split, fund raise, order, guidance. Tag the most material one as primary and the rest as secondary. If two are comparable, tag the event "mixed" and don't add size. Chirag's study keeps only Financial Results rows and drops other purposes (MC P1-R12), and he calls the catalyst the least important factor (DD P1-R4). So precision here matters more for research than for the entry.

**Q076. Is the catalyst company-specific, sector-wide, or part of a general market rebound?**
*Taught + Default (test).* Check peers and the index at 9:08.
- In commoditised sectors, a leader's surprise moves peers the same day (Dodla → Parag, Hatsun; DD P3-R41).
- A sector theme can supply the bias (PSU banks; MC P5-R16).
- A stalled sector can revive on a fresh EP (Mazagon after Cochin; DD P3-R44).

Default (test): call it company-specific if the stock's gap exceeds the NIFTY gap by at least 3 points and its sector index's gap by at least 2 points. Otherwise tag it sector-wide or market rebound, and expect weaker follow-through.

**Q077. What public expectations existed before the announcement, and how reliable is that record?**
*Taught + Inferred.* Formal records are thin: India's tracked universe is small, so perception matters more than reported numbers (DD P2-R6). Usable records:
- management guidance from the last concall;
- the prior result;
- peer results already out this season;
- monthly operating data (auto volumes; MC ~2:03:51);
- price action in the ~20 sessions before results (MC P3-R26).

A 6–7-day run-up means expectations were already raised (MC P4-R13, MC P4-R14). All of these are approximate, so treat the gap itself as the market's verdict.

**Q078. If a rumour precedes a filing, what evidence is required before the candidate becomes tradable?**
*Default (test) + India fact.* A rumour alone isn't tradable; news can be planted (MC P5-R52). Require an exchange filing or the company's clarification. India fact: SEBI requires the largest listed companies to confirm or deny market rumours reported in mainstream media (check the current circular). A rumour that moved the price first also reduces neglect, so the filing-day gap may already be priced in (DD P1-R5). Default (test): if the filing follows a rumour-driven run-up of at least 10% over 5 sessions, trade only the follow-through.

**Q079. What is the maximum acceptable information gap when the catalyst cannot be verified before the open?**
*Taught + Default (test).* Chirag will trade gaps on price action alone (DD P2-R47), so an unexplained gap can be traded if you accept that risk. Default (test): if the cause is still unknown at 9:15, use velocity management only, at half risk, with the stop at cost by ~11:00 (MC P6-R20). Don't carry overnight until a filing is found. If you can't find the cause by the close, exit.

**Q080. When does a clarification or contradictory filing require immediate reassessment of an open position?**
*Default (test).* Reassess the same session when a clarification denies the reported news, corrects key numbers or adds a material condition, or when management talks down the result (rare: HBL; MC P5-R54). Exit if the filing removes the catalyst; halve the position if it only adds doubt. Don't wait for the price stop, which doesn't guarantee its fill price (SEBI risk disclosure). Log the event.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** issuer/ISIN, both exchange dissemination times, receipt time, attachment hash, and revision lineage.
- **Decision:** Use the earliest independently verified public availability, but simulate this system only after its actual receipt and processing.
- **Acceptance check:** Duplicate exchange copies do not create two catalysts. A correction creates new evidence and reassessment, not deletion of the original decision context.
